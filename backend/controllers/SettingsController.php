<?php
// backend/controllers/SettingsController.php

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../models/Setting.php';
require_once __DIR__ . '/../models/ActivityLog.php';
require_once __DIR__ . '/../middleware/AuthMiddleware.php';

class SettingsController {
    public function getPublic(): void {
        try {
            $settingModel = new Setting();
            $settings = $settingModel->getPublicSettings();
            Response::success('Public settings retrieved successfully.', $settings);
        } catch (Exception $e) {
            error_log("Failed to get settings: " . $e->getMessage());
            Response::serverError('Unable to load website settings.');
        }
    }

    public function update(): void {
        $user = AuthMiddleware::authenticate();

        $rawInput = file_get_contents('php://input');
        $data = json_decode($rawInput, true);

        if (!is_array($data)) {
            Response::error('Invalid settings payload.', 400);
        }

        // Allowed setting keys
        $allowed = [
            'business_name', 'owner_name', 'address', 
            'phone', 'whatsapp', 'email', 'opening_hours', 'google_maps_url'
        ];

        $toUpdate = [];
        foreach ($allowed as $key) {
            if (isset($data[$key])) {
                $toUpdate[$key] = strip_tags(trim((string)$data[$key]));
            }
        }

        if (empty($toUpdate)) {
            Response::error('No valid settings provided to update.', 400);
        }

        try {
            $settingModel = new Setting();
            $settingModel->updateBatch($toUpdate);

            $log = new ActivityLog();
            $log->log(
                $user['user_id'],
                'UPDATE_SETTINGS',
                'Updated business website settings: ' . implode(', ', array_keys($toUpdate))
            );

            Response::success('Website settings updated successfully.', $settingModel->getPublicSettings());
        } catch (Exception $e) {
            error_log("Settings update error: " . $e->getMessage());
            Response::serverError('Failed to save settings updates.');
        }
    }
}
