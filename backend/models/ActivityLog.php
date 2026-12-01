<?php
// backend/models/ActivityLog.php

require_once __DIR__ . '/../config/database.php';

class ActivityLog {
    private PDO $db;

    public function __construct() {
        $this->db = Database::getConnection();
    }

    public function log(?int $adminId, string $action, string $description): void {
        try {
            $stmt = $this->db->prepare(
                "INSERT INTO activity_logs (admin_id, action, description) VALUES (:admin_id, :action, :description)"
            );
            $stmt->execute([
                ':admin_id'    => $adminId,
                ':action'      => $action,
                ':description' => $description
            ]);
        } catch (Exception $e) {
            // Activity log failure should not break main flow
            error_log("Failed to write activity log: " . $e->getMessage());
        }
    }

    public function getRecent(int $limit = 10): array {
        $stmt = $this->db->prepare(
            "SELECT al.*, u.name as admin_name, u.username as admin_username 
             FROM activity_logs al 
             LEFT JOIN admin_users u ON al.admin_id = u.id 
             ORDER BY al.created_at DESC 
             LIMIT :limit"
        );
        $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
        $stmt->execute();
        return $stmt->fetchAll();
    }
}
