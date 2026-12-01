<?php
// backend/controllers/ContactController.php

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../validators/ContactValidator.php';
require_once __DIR__ . '/../models/Enquiry.php';

class ContactController {
    public function submit(): void {
        $rawInput = file_get_contents('php://input');
        $data = json_decode($rawInput, true);

        if (!is_array($data)) {
            Response::error('Invalid JSON request payload.', 400);
        }

        // Validate
        $errors = ContactValidator::validate($data);
        if (!empty($errors)) {
            Response::error('Validation failed. Please correct the highlighted fields.', 422, $errors);
        }

        // Sanitize
        $sanitized = ContactValidator::sanitize($data);

        // Get Client IP safely
        $ipAddress = $_SERVER['HTTP_CF_CONNECTING_IP'] 
            ?? $_SERVER['HTTP_X_FORWARDED_FOR'] 
            ?? $_SERVER['REMOTE_ADDR'] 
            ?? null;
        if ($ipAddress && str_contains($ipAddress, ',')) {
            $ipAddress = trim(explode(',', $ipAddress)[0]);
        }

        try {
            $enquiryModel = new Enquiry();
            $enquiry = $enquiryModel->create($sanitized, $ipAddress);

            Response::success(
                'Thank you for contacting AB Super Market! Your enquiry has been submitted successfully.',
                [
                    'enquiry_number' => $enquiry['enquiry_number'],
                    'full_name'      => $enquiry['full_name'],
                    'created_at'     => $enquiry['created_at']
                ],
                201
            );
        } catch (Exception $e) {
            error_log("Enquiry creation failure: " . $e->getMessage());
            Response::serverError('Unable to submit enquiry at this time. Please try again or call us directly.');
        }
    }
}
