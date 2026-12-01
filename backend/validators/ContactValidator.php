<?php
// backend/validators/ContactValidator.php

class ContactValidator {
    public static function validate(array $data): array {
        $errors = [];

        // Full Name
        $fullName = isset($data['full_name']) ? trim($data['full_name']) : '';
        if ($fullName === '') {
            $errors['full_name'] = 'Full Name is required.';
        } elseif (mb_strlen($fullName) < 2) {
            $errors['full_name'] = 'Full Name must be at least 2 characters.';
        } elseif (mb_strlen($fullName) > 100) {
            $errors['full_name'] = 'Full Name cannot exceed 100 characters.';
        }

        // Phone Number (Indian mobile validation)
        $phone = isset($data['phone']) ? trim($data['phone']) : '';
        if ($phone === '') {
            $errors['phone'] = 'Phone number is required.';
        } else {
            // Strip common separators: spaces, dashes, parentheses
            $cleanPhone = preg_replace('/[\s\-\(\)]+/', '', $phone);
            // Allow +919876543210, 919876543210, 09876543210, or 9876543210
            if (!preg_match('/^(?:\+91|91|0)?[6-9]\d{9}$/', $cleanPhone)) {
                $errors['phone'] = 'Please enter a valid 10-digit Indian mobile number.';
            }
        }

        // Email (Optional)
        $email = isset($data['email']) ? trim($data['email']) : '';
        if ($email !== '') {
            if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
                $errors['email'] = 'Please enter a valid email address.';
            } elseif (mb_strlen($email) > 150) {
                $errors['email'] = 'Email address cannot exceed 150 characters.';
            }
        }

        // Subject
        $subject = isset($data['subject']) ? trim($data['subject']) : '';
        if ($subject === '') {
            $errors['subject'] = 'Subject is required.';
        } elseif (mb_strlen($subject) < 3) {
            $errors['subject'] = 'Subject must be at least 3 characters.';
        } elseif (mb_strlen($subject) > 150) {
            $errors['subject'] = 'Subject cannot exceed 150 characters.';
        }

        // Message
        $message = isset($data['message']) ? trim($data['message']) : '';
        if ($message === '') {
            $errors['message'] = 'Message is required.';
        } elseif (mb_strlen($message) < 10) {
            $errors['message'] = 'Message must be at least 10 characters long.';
        } elseif (mb_strlen($message) > 3000) {
            $errors['message'] = 'Message cannot exceed 3000 characters.';
        }

        // Privacy Consent
        $consent = $data['consent'] ?? null;
        if ($consent !== true && $consent !== 'true' && $consent !== 1 && $consent !== '1') {
            $errors['consent'] = 'You must agree to the privacy policy before submitting.';
        }

        return $errors;
    }

    public static function sanitize(array $data): array {
        return [
            'full_name' => strip_tags(trim($data['full_name'] ?? '')),
            'phone'     => strip_tags(trim($data['phone'] ?? '')),
            'email'     => !empty($data['email']) ? filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL) : null,
            'subject'   => strip_tags(trim($data['subject'] ?? '')),
            'message'   => strip_tags(trim($data['message'] ?? '')),
        ];
    }
}
