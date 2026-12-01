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
        return $stmt->fetchAll();
    }

    public function getById(int $id): ?array {
        $stmt = $this->db->prepare("SELECT * FROM departments WHERE id = :id LIMIT 1");
        $stmt->execute([':id' => $id]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    public function update(int $id, array $data): bool {
        $allowedFields = ['name', 'description', 'image_url', 'group_id', 'group_name', 'tag', 'display_order', 'is_active'];
        $updates = [];
        $params = [':id' => $id];

        foreach ($allowedFields as $field) {
            if (array_key_exists($field, $data)) {
                $updates[] = "`$field` = :$field";
                $params[":$field"] = $data[$field];
            }
        }

        if (empty($updates)) {
            return false;
        }

        $sql = "UPDATE departments SET " . implode(', ', $updates) . " WHERE id = :id";
        $stmt = $this->db->prepare($sql);
        return $stmt->execute($params);
    }

    public function create(array $data): ?array {
        $sql = "INSERT INTO departments (code, name, description, image_url, group_id, group_name, tag, display_order, is_active) 
                VALUES (:code, :name, :description, :image_url, :group_id, :group_name, :tag, :display_order, :is_active)";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([
            ':code'          => $data['code'],
            ':name'          => $data['name'],
            ':description'   => $data['description'],
            ':image_url'     => $data['image_url'],
            ':group_id'      => $data['group_id'] ?? 'grocery-food',
            ':group_name'    => $data['group_name'] ?? 'Grocery & Food Essentials',
            ':tag'           => $data['tag'] ?? 'In-Store',
            ':display_order' => (int)($data['display_order'] ?? 0),
            ':is_active'     => isset($data['is_active']) ? (int)$data['is_active'] : 1,
        ]);

        $id = (int)$this->db->lastInsertId();
        return $this->getById($id);
    }

    public function delete(int $id): bool {
        $stmt = $this->db->prepare("DELETE FROM departments WHERE id = :id");
        return $stmt->execute([':id' => $id]);
    }
}
