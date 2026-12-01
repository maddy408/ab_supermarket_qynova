<?php
// backend/models/Department.php

require_once __DIR__ . '/../config/database.php';

class Department {
    private PDO $db;

    public function __construct() {
        $this->db = Database::getConnection();
    }

    public function getAll(bool $activeOnly = true, ?string $group = null): array {
        $conditions = [];
        $params = [];

        if ($activeOnly) {
            $conditions[] = "is_active = 1";
        }

        if (!empty($group) && strtoupper($group) !== 'ALL') {
            $conditions[] = "group_id = :group_id";
            $params[':group_id'] = $group;
        }

        $where = !empty($conditions) ? "WHERE " . implode(' AND ', $conditions) : '';
        $sql = "SELECT id, code, name, description, image_url, group_id, group_name, tag, display_order, is_active, created_at, updated_at 
                FROM departments 
                $where 
                ORDER BY display_order ASC, id ASC";

        $stmt = $this->db->prepare($sql);
        $stmt->execute($params);
        $rows = $stmt->fetchAll();

        return array_map([$this, 'normalizeRow'], $rows);
    }

    public function getById(int $id): ?array {
        $stmt = $this->db->prepare("SELECT * FROM departments WHERE id = :id LIMIT 1");
        $stmt->execute([':id' => $id]);
        $row = $stmt->fetch();
        return $row ? $this->normalizeRow($row) : null;
    }

    private function normalizeRow(array $row): array {
        $row['id'] = (int)($row['id'] ?? 0);
        $row['display_order'] = (int)($row['display_order'] ?? 0);
        $row['is_active'] = (int)($row['is_active'] ?? 1);

        $code = trim((string)($row['code'] ?? ''));
        $imageUrl = trim((string)($row['image_url'] ?? ''));

        if ($imageUrl === '' && $code !== '') {
            $imageUrl = "/assets/images/departments/{$code}.jpg";
        } elseif (str_starts_with($imageUrl, '/uploads/departments/')) {
            // Ensure local backend upload actually exists; if missing on host, fall back to built-in asset
            $diskPath = __DIR__ . '/../public' . $imageUrl;
            if (!is_file($diskPath) && $code !== '') {
                $imageUrl = "/assets/images/departments/{$code}.jpg";
            }
        }

        $row['image_url'] = $imageUrl;
        $row['fallback_image'] = $code !== '' ? "/assets/images/departments/{$code}.jpg" : '/assets/images/promo-banner.jpg';

        return $row;
    }
}
