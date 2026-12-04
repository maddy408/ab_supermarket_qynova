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

    public function update(): void {
        try {
            $input = json_decode(file_get_contents('php://input'), true) ?? [];
            $settingModel = new Setting();
            $settingModel->updateSettings($input);
            $updated = $settingModel->getPublicSettings();
            Response::success('Settings updated successfully.', $updated);
        } catch (Exception $e) {
            error_log("Failed to update settings: " . $e->getMessage());
            Response::serverError('Unable to update website settings.');
        }
    }
}
