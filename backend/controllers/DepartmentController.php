<?php
// backend/controllers/DepartmentController.php

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../models/Department.php';
require_once __DIR__ . '/../models/ActivityLog.php';
require_once __DIR__ . '/../middleware/AuthMiddleware.php';

class DepartmentController {
    public function publicIndex(): void {
        try {
            $group = $_GET['group'] ?? null;
            $deptModel = new Department();
            $departments = $deptModel->getAll(true, $group);

            Response::success('Departments fetched successfully from MySQL.', [
                'total'       => count($departments),
                'departments' => $departments
            ]);
        } catch (Exception $e) {
            error_log("Failed to fetch departments: " . $e->getMessage());
            Response::serverError('Unable to load departments.');
        }
    }

    public function adminIndex(): void {
        AuthMiddleware::authenticate();

        try {
            $group = $_GET['group'] ?? null;
            $deptModel = new Department();
            $departments = $deptModel->getAll(false, $group);

            Response::success('All departments retrieved for administration.', [
                'total'       => count($departments),
                'departments' => $departments
            ]);
        } catch (Exception $e) {
            error_log("Failed to fetch admin departments: " . $e->getMessage());
            Response::serverError('Unable to load departments.');
        }
    }

    public function show(int $id): void {
        try {
            $deptModel = new Department();
            $dept = $deptModel->getById($id);

            if (!$dept) {
                Response::notFound("Department #$id not found.");
            }

            Response::success('Department details retrieved.', $dept);
        } catch (Exception $e) {
            Response::serverError('Unable to load department.');
        }
    }

    public function update(int $id): void {
        $user = AuthMiddleware::authenticate();

        $rawInput = file_get_contents('php://input');
        $data = json_decode($rawInput, true);

        if (!is_array($data)) {
            Response::error('Invalid department payload.', 400);
        }

        $deptModel = new Department();
        $existing = $deptModel->getById($id);

        if (!$existing) {
            Response::notFound("Department #$id not found.");
        }

        $fieldsToUpdate = [];
        if (isset($data['name'])) $fieldsToUpdate['name'] = trim((string)$data['name']);
        if (isset($data['description'])) $fieldsToUpdate['description'] = trim((string)$data['description']);
        if (isset($data['image_url'])) $fieldsToUpdate['image_url'] = trim((string)$data['image_url']);
        if (isset($data['group_id'])) $fieldsToUpdate['group_id'] = trim((string)$data['group_id']);
        if (isset($data['group_name'])) $fieldsToUpdate['group_name'] = trim((string)$data['group_name']);
        if (isset($data['tag'])) $fieldsToUpdate['tag'] = trim((string)$data['tag']);
        if (isset($data['display_order'])) $fieldsToUpdate['display_order'] = (int)$data['display_order'];
        if (isset($data['is_active'])) $fieldsToUpdate['is_active'] = (int)$data['is_active'];

        try {
            $deptModel->update($id, $fieldsToUpdate);

            $log = new ActivityLog();
            $log->log(
                $user['user_id'],
                'UPDATE_DEPARTMENT',
                "Updated department '{$existing['name']}' in MySQL database."
            );

            Response::success('Department updated successfully.', $deptModel->getById($id));
        } catch (Exception $e) {
            error_log("Department update failed: " . $e->getMessage());
            Response::serverError('Failed to update department.');
        }
    }

    public function create(): void {
        $user = AuthMiddleware::authenticate();

        $rawInput = file_get_contents('php://input');
        $data = json_decode($rawInput, true);

        if (!is_array($data) || empty($data['name']) || empty($data['code'])) {
            Response::error('Department code and name are required.', 422);
        }

        try {
            $deptModel = new Department();
            $created = $deptModel->create($data);

            $log = new ActivityLog();
            $log->log(
                $user['user_id'],
                'CREATE_DEPARTMENT',
                "Created new department '{$created['name']}' in MySQL."
            );

            Response::success('Department created successfully.', $created, 201);
        } catch (Exception $e) {
            error_log("Failed to create department: " . $e->getMessage());
            Response::serverError('Unable to create department.');
        }
    }

    public function delete(int $id): void {
        $user = AuthMiddleware::authenticate();

        $deptModel = new Department();
        $existing = $deptModel->getById($id);

        if (!$existing) {
            Response::notFound("Department #$id not found.");
        }

        try {
            $deptModel->delete($id);

            $log = new ActivityLog();
            $log->log(
                $user['user_id'],
                'DELETE_DEPARTMENT',
                "Deleted department '{$existing['name']}' from MySQL."
            );

            Response::success('Department deleted successfully.');
        } catch (Exception $e) {
            error_log("Failed to delete department: " . $e->getMessage());
            Response::serverError('Unable to delete department.');
        }
    }
}
