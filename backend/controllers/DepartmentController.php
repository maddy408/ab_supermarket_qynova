<?php
// backend/controllers/DepartmentController.php

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../models/Department.php';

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

    public function show(int $id): void {
        try {
            $deptModel = new Department();
            $dept = $deptModel->getById($id);

            if (!$dept || (int)$dept['is_active'] !== 1) {
                Response::notFound("Department #$id not found.");
            }

            Response::success('Department details retrieved.', $dept);
        } catch (Exception $e) {
            Response::serverError('Unable to load department.');
        }
    }
}
