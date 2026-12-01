<?php
// backend/models/User.php

require_once __DIR__ . '/../config/database.php';

class User {
    private PDO $db;

    public function __construct() {
        $this->db = Database::getConnection();
    }

    public function findByUsername(string $username): ?array {
        $stmt = $this->db->prepare(
            "SELECT * FROM admin_users WHERE username = :username LIMIT 1"
        );
        $stmt->execute([':username' => $username]);
        $user = $stmt->fetch();
        return $user ?: null;
    }

    public function findById(int $id): ?array {
        $stmt = $this->db->prepare(
            "SELECT id, name, username, email, role, status, last_login_at, created_at FROM admin_users WHERE id = :id LIMIT 1"
        );
        $stmt->execute([':id' => $id]);
        $user = $stmt->fetch();
        return $user ?: null;
    }

    public function updateLastLogin(int $id): void {
        $stmt = $this->db->prepare(
            "UPDATE admin_users SET last_login_at = NOW() WHERE id = :id"
        );
        $stmt->execute([':id' => $id]);
    }
}
