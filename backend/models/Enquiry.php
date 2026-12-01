<?php
// backend/models/Enquiry.php

require_once __DIR__ . '/../config/database.php';

class Enquiry {
    private PDO $db;

    public function __construct() {
        $this->db = Database::getConnection();
    }

    public function create(array $data, ?string $ipAddress = null): array {
        // Generate a clean professional enquiry number, e.g. AB-202611-0042
        $prefix = 'AB-' . date('Ym') . '-';
        $randomSuffix = strtoupper(bin2hex(random_bytes(2)));
        $enquiryNumber = $prefix . $randomSuffix;

        $sql = "INSERT INTO contact_enquiries 
                (enquiry_number, full_name, phone, email, subject, message, status, ip_address) 
                VALUES (:enquiry_number, :full_name, :phone, :email, :subject, :message, 'NEW', :ip_address)";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([
            ':enquiry_number' => $enquiryNumber,
            ':full_name'      => $data['full_name'],
            ':phone'          => $data['phone'],
            ':email'          => $data['email'] ?? null,
            ':subject'        => $data['subject'],
            ':message'        => $data['message'],
            ':ip_address'     => $ipAddress
        ]);

        $insertedId = (int)$this->db->lastInsertId();
        return $this->getById($insertedId);
    }

    public function getById(int $id): ?array {
        $stmt = $this->db->prepare("SELECT * FROM contact_enquiries WHERE id = :id LIMIT 1");
        $stmt->execute([':id' => $id]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    public function getAll(array $filters = [], int $page = 1, int $limit = 10): array {
        $conditions = [];
        $params = [];

        // Filter by status
        if (!empty($filters['status']) && strtoupper($filters['status']) !== 'ALL') {
            $conditions[] = "status = :status";
            $params[':status'] = strtoupper($filters['status']);
        }

        // Search query
        if (!empty($filters['search'])) {
            $search = '%' . trim($filters['search']) . '%';
            $conditions[] = "(full_name LIKE :s1 OR phone LIKE :s2 OR email LIKE :s3 OR enquiry_number LIKE :s4 OR subject LIKE :s5)";
            $params[':s1'] = $search;
            $params[':s2'] = $search;
            $params[':s3'] = $search;
            $params[':s4'] = $search;
            $params[':s5'] = $search;
        }

        $whereClause = count($conditions) > 0 ? "WHERE " . implode(' AND ', $conditions) : '';

        // Get total count
        $countSql = "SELECT COUNT(*) as total FROM contact_enquiries $whereClause";
        $countStmt = $this->db->prepare($countSql);
        $countStmt->execute($params);
        $totalRecords = (int)$countStmt->fetch()['total'];

        // Get paginated rows
        $offset = max(0, ($page - 1) * $limit);
        $sql = "SELECT * FROM contact_enquiries $whereClause ORDER BY created_at DESC LIMIT :limit OFFSET :offset";
        $stmt = $this->db->prepare($sql);

        foreach ($params as $key => $val) {
            $stmt->bindValue($key, $val);
        }
        $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
        $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
        $stmt->execute();

        $rows = $stmt->fetchAll();

        return [
            'enquiries'   => $rows,
            'total'       => $totalRecords,
            'page'        => $page,
            'limit'       => $limit,
            'total_pages' => ceil($totalRecords / $limit) ?: 1
        ];
    }

    public function updateStatus(int $id, string $status): bool {
        $allowedStatuses = ['NEW', 'READ', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'];
        $status = strtoupper($status);
        if (!in_array($status, $allowedStatuses, true)) {
            throw new InvalidArgumentException("Invalid status value '$status'.");
        }

        $stmt = $this->db->prepare("UPDATE contact_enquiries SET status = :status WHERE id = :id");
        return $stmt->execute([':status' => $status, ':id' => $id]);
    }

    public function updateNotes(int $id, string $notes): bool {
        $stmt = $this->db->prepare("UPDATE contact_enquiries SET admin_notes = :notes WHERE id = :id");
        return $stmt->execute([':notes' => $notes, ':id' => $id]);
    }

    public function delete(int $id): bool {
        $stmt = $this->db->prepare("DELETE FROM contact_enquiries WHERE id = :id");
        return $stmt->execute([':id' => $id]);
    }

    public function getStats(): array {
        $sql = "SELECT 
                    COUNT(*) as total,
                    SUM(CASE WHEN status = 'NEW' THEN 1 ELSE 0 END) as new_count,
                    SUM(CASE WHEN status = 'READ' THEN 1 ELSE 0 END) as read_count,
                    SUM(CASE WHEN status = 'IN_PROGRESS' THEN 1 ELSE 0 END) as in_progress_count,
                    SUM(CASE WHEN status = 'RESOLVED' THEN 1 ELSE 0 END) as resolved_count,
                    SUM(CASE WHEN status = 'CLOSED' THEN 1 ELSE 0 END) as closed_count
                FROM contact_enquiries";
        $stmt = $this->db->query($sql);
        $counts = $stmt->fetch();

        // Get 5 recent enquiries
        $recentStmt = $this->db->query("SELECT id, enquiry_number, full_name, phone, subject, status, created_at FROM contact_enquiries ORDER BY created_at DESC LIMIT 5");
        $recent = $recentStmt->fetchAll();

        return [
            'total'       => (int)($counts['total'] ?? 0),
            'new'         => (int)($counts['new_count'] ?? 0),
            'read'        => (int)($counts['read_count'] ?? 0),
            'in_progress' => (int)($counts['in_progress_count'] ?? 0),
            'resolved'    => (int)($counts['resolved_count'] ?? 0),
            'closed'      => (int)($counts['closed_count'] ?? 0),
            'recent'      => $recent
        ];
    }
}
