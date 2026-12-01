<?php
// backend/controllers/AdminEnquiryController.php

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../models/Enquiry.php';
require_once __DIR__ . '/../models/ActivityLog.php';
require_once __DIR__ . '/../middleware/AuthMiddleware.php';

class AdminEnquiryController {
    public function index(): void {
        $user = AuthMiddleware::authenticate();

        $page = max(1, (int)($_GET['page'] ?? 1));
        $limit = min(50, max(5, (int)($_GET['limit'] ?? 10)));
        $status = $_GET['status'] ?? 'ALL';
        $search = $_GET['search'] ?? '';

        $enquiryModel = new Enquiry();
        $result = $enquiryModel->getAll(['status' => $status, 'search' => $search], $page, $limit);

        Response::success('Enquiries retrieved successfully.', $result);
    }

    public function show(int $id): void {
        $user = AuthMiddleware::authenticate();

        $enquiryModel = new Enquiry();
        $enquiry = $enquiryModel->getById($id);

        if (!$enquiry) {
            Response::notFound("Enquiry #$id not found.");
        }

        // If status is NEW, automatically mark as READ
        if ($enquiry['status'] === 'NEW') {
            $enquiryModel->updateStatus($id, 'READ');
            $enquiry['status'] = 'READ';

            $log = new ActivityLog();
            $log->log($user['user_id'], 'READ_ENQUIRY', "Marked enquiry {$enquiry['enquiry_number']} as READ.");
        }

        Response::success('Enquiry retrieved successfully.', $enquiry);
    }

    public function updateStatus(int $id): void {
        $user = AuthMiddleware::authenticate();

        $rawInput = file_get_contents('php://input');
        $data = json_decode($rawInput, true);
        $newStatus = trim($data['status'] ?? '');

        $enquiryModel = new Enquiry();
        $enquiry = $enquiryModel->getById($id);

        if (!$enquiry) {
            Response::notFound("Enquiry #$id not found.");
        }

        try {
            $enquiryModel->updateStatus($id, $newStatus);

            $log = new ActivityLog();
            $log->log(
                $user['user_id'],
                'UPDATE_STATUS',
                "Changed status of enquiry {$enquiry['enquiry_number']} from {$enquiry['status']} to $newStatus."
            );

            Response::success('Enquiry status updated successfully.', [
                'id'        => $id,
                'status'    => strtoupper($newStatus),
                'old_status'=> $enquiry['status']
            ]);
        } catch (InvalidArgumentException $e) {
            Response::error($e->getMessage(), 422);
        } catch (Exception $e) {
            error_log("Failed to update status: " . $e->getMessage());
            Response::serverError('Unable to update enquiry status.');
        }
    }

    public function updateNotes(int $id): void {
        $user = AuthMiddleware::authenticate();

        $rawInput = file_get_contents('php://input');
        $data = json_decode($rawInput, true);
        $notes = trim($data['notes'] ?? '');

        $enquiryModel = new Enquiry();
        $enquiry = $enquiryModel->getById($id);

        if (!$enquiry) {
            Response::notFound("Enquiry #$id not found.");
        }

        try {
            $enquiryModel->updateNotes($id, $notes);

            $log = new ActivityLog();
            $log->log(
                $user['user_id'],
                'UPDATE_NOTES',
                "Updated admin notes on enquiry {$enquiry['enquiry_number']}."
            );

            Response::success('Admin notes saved successfully.', [
                'id'    => $id,
                'notes' => $notes
            ]);
        } catch (Exception $e) {
            error_log("Failed to update notes: " . $e->getMessage());
            Response::serverError('Unable to save admin notes.');
        }
    }

    public function delete(int $id): void {
        $user = AuthMiddleware::authenticate();

        $enquiryModel = new Enquiry();
        $enquiry = $enquiryModel->getById($id);

        if (!$enquiry) {
            Response::notFound("Enquiry #$id not found.");
        }

        try {
            $enquiryModel->delete($id);

            $log = new ActivityLog();
            $log->log(
                $user['user_id'],
                'DELETE_ENQUIRY',
                "Deleted customer enquiry {$enquiry['enquiry_number']} submitted by {$enquiry['full_name']}."
            );

            Response::success('Enquiry deleted successfully.');
        } catch (Exception $e) {
            error_log("Failed to delete enquiry: " . $e->getMessage());
            Response::serverError('Unable to delete enquiry.');
        }
    }

    public function getDashboardStats(): void {
        $user = AuthMiddleware::authenticate();

        try {
            $enquiryModel = new Enquiry();
            $stats = $enquiryModel->getStats();

            $log = new ActivityLog();
            $recentLogs = $log->getRecent(6);

            Response::success('Dashboard statistics retrieved successfully.', [
                'metrics'     => [
                    'total'       => $stats['total'],
                    'new'         => $stats['new'],
                    'read'        => $stats['read'],
                    'in_progress' => $stats['in_progress'],
                    'resolved'    => $stats['resolved'],
                    'closed'      => $stats['closed']
                ],
                'recent_enquiries' => $stats['recent'],
                'recent_activity'  => $recentLogs
            ]);
        } catch (Exception $e) {
            error_log("Dashboard stats error: " . $e->getMessage());
            Response::serverError('Unable to calculate dashboard statistics.');
        }
    }
}
