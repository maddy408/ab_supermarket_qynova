<?php
// backend/controllers/SettingsController.php

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../models/Setting.php';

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
}
