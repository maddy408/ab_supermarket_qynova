<?php
// backend/controllers/AdminController.php

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../config/database.php';

class AdminController {
    private static function getSecret(): string {
        return getenv('AB_ADMIN_SECRET') ?: 'ab_supermarket_pavoorchatram_secret_key_2026';
    }

    public static function requireAuth(): void {
        $headers = function_exists('getallheaders') ? getallheaders() : [];
        $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? ($_SERVER['HTTP_AUTHORIZATION'] ?? '');
        if (!str_starts_with($authHeader, 'Bearer ')) {
            Response::error('Unauthorized. Please log in.', 401);
        }
        $token = substr($authHeader, 7);
        $parts = explode('.', $token);
        if (count($parts) !== 2) {
            Response::error('Invalid token.', 401);
        }
        [$payloadB64, $sig] = $parts;
        $expectedSig = hash_hmac('sha256', $payloadB64, self::getSecret());
        if (!hash_equals($expectedSig, $sig)) {
            Response::error('Invalid or expired token.', 401);
        }
        $payload = json_decode(base64_decode($payloadB64), true);
        if (!$payload || ($payload['exp'] ?? 0) < time()) {
            Response::error('Session expired. Please log in again.', 401);
        }
    }

    public function login(): void {
        $input = json_decode(file_get_contents('php://input'), true) ?? [];
        $email = trim($input['email'] ?? '');
        $password = (string)($input['password'] ?? '');

        $validEmail = getenv('AB_ADMIN_EMAIL') ?: 'admin@absupermarket.com';
        $validPassword = getenv('AB_ADMIN_PASSWORD') ?: 'admin123';

        $isValidPass = false;
        try {
            $db = Database::getConnection();
            $stmt = $db->prepare("SELECT setting_value FROM website_settings WHERE setting_key = 'admin_password_hash'");
            $stmt->execute();
            $hashRow = $stmt->fetch();
            if ($hashRow && !empty($hashRow['setting_value'])) {
                $isValidPass = password_verify($password, $hashRow['setting_value']);
            } else {
                $isValidPass = ($password === $validPassword);
            }
        } catch (Exception $e) {
            $isValidPass = ($password === $validPassword);
        }

        if (strcasecmp($email, $validEmail) !== 0 || !$isValidPass) {
            Response::error('Invalid email or password.', 401);
        }

        $payload = [
            'email' => $validEmail,
            'exp'   => time() + (7 * 86400),
        ];
        $payloadB64 = base64_encode(json_encode($payload));
        $sig = hash_hmac('sha256', $payloadB64, self::getSecret());

        Response::success('Login successful.', [
            'token' => "$payloadB64.$sig",
            'email' => $validEmail,
        ]);
    }

    public function changePassword(): void {
        $input = json_decode(file_get_contents('php://input'), true) ?? [];
        $newPassword = (string)($input['new_password'] ?? '');
        if (strlen($newPassword) < 6) {
            Response::error('New password must be at least 6 characters.', 400);
        }
        try {
            $db = Database::getConnection();
            $hash = password_hash($newPassword, PASSWORD_DEFAULT);
            $stmt = $db->prepare(
                "INSERT INTO website_settings (setting_key, setting_value) VALUES ('admin_password_hash', ?)
                 ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)"
            );
            $stmt->execute([$hash]);
            Response::success('Password updated successfully.');
        } catch (Exception $e) {
            Response::serverError('Unable to update password.');
        }
    }

    public function uploadImage(): void {
        if (!isset($_FILES['image']) || $_FILES['image']['error'] !== UPLOAD_ERR_OK) {
            Response::error('No valid image file uploaded.', 400);
        }

        $file = $_FILES['image'];
        $allowed = ['jpg', 'jpeg', 'png', 'webp'];
        $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
        if (!in_array($ext, $allowed, true)) {
            Response::error('Only JPG, JPEG, PNG, and WEBP images are allowed.', 400);
        }

        $folder = preg_replace('/[^a-zA-Z0-9_-]/', '', $_POST['folder'] ?? 'general') ?: 'general';
        $uploadDir = __DIR__ . '/../public/uploads/' . $folder;
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0775, true);
        }

        $filename = uniqid('img_', true) . '.' . $ext;
        $targetPath = $uploadDir . '/' . $filename;
        if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
            Response::serverError('Failed to save uploaded image.');
        }

        Response::success('Image uploaded successfully.', [
            'url' => "/uploads/$folder/$filename",
        ]);
    }

    private function ensureGalleryTable(PDO $db): void {
        $db->exec("
            CREATE TABLE IF NOT EXISTS gallery_images (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(150) NOT NULL,
                image_url VARCHAR(500) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
        ");
    }

    public function getGallery(): void {
        try {
            $db = Database::getConnection();
            $this->ensureGalleryTable($db);
            $stmt = $db->query("SELECT id, title, image_url, created_at FROM gallery_images ORDER BY id DESC");
            Response::success('Gallery retrieved.', $stmt->fetchAll());
        } catch (Exception $e) {
            Response::serverError('Unable to load gallery.');
        }
    }

    public function addGalleryImage(): void {
        try {
            $input = json_decode(file_get_contents('php://input'), true) ?? [];
            $title = trim($input['title'] ?? 'Store Photo');
            $imageUrl = trim($input['image_url'] ?? '');
            if ($imageUrl === '') {
                Response::error('Image URL is required.', 400);
            }
            $db = Database::getConnection();
            $this->ensureGalleryTable($db);
            $stmt = $db->prepare("INSERT INTO gallery_images (title, image_url) VALUES (?, ?)");
            $stmt->execute([$title, $imageUrl]);
            Response::success('Gallery image added.', ['id' => (int)$db->lastInsertId(), 'title' => $title, 'image_url' => $imageUrl]);
        } catch (Exception $e) {
            Response::serverError('Unable to add gallery image.');
        }
    }

    public function deleteGalleryImage(int $id): void {
        try {
            $db = Database::getConnection();
            $this->ensureGalleryTable($db);
            $stmt = $db->prepare("DELETE FROM gallery_images WHERE id = ?");
            $stmt->execute([$id]);
            Response::success('Gallery image deleted.');
        } catch (Exception $e) {
            Response::serverError('Unable to delete gallery image.');
        }
    }

    public function createDepartment(): void {
        try {
            $input = json_decode(file_get_contents('php://input'), true) ?? [];
            $name = trim($input['name'] ?? '');
            if ($name === '') {
                Response::error('Department name is required.', 400);
            }
            $slug = strtolower(trim(preg_replace('/[^a-zA-Z0-9]+/', '-', $name), '-'));
            $group = trim($input['category_group'] ?? 'Groceries');
            $desc = trim($input['description'] ?? '');
            $imageUrl = trim($input['image_url'] ?? '');

            $db = Database::getConnection();
            $stmt = $db->prepare("INSERT INTO departments (name, slug, category_group, description, image_url, is_active) VALUES (?, ?, ?, ?, ?, 1)");
            $stmt->execute([$name, $slug, $group, $desc, $imageUrl]);
            Response::success('Department created.', ['id' => (int)$db->lastInsertId()]);
        } catch (Exception $e) {
            Response::serverError('Unable to create department.');
        }
    }

    public function updateDepartment(int $id): void {
        try {
            $input = json_decode(file_get_contents('php://input'), true) ?? [];
            $db = Database::getConnection();
            $fields = [];
            $params = [];
            foreach (['name', 'category_group', 'description', 'image_url'] as $col) {
                if (array_key_exists($col, $input)) {
                    $fields[] = "$col = ?";
                    $params[] = trim((string)$input[$col]);
                }
            }
            if (empty($fields)) {
                Response::error('No fields to update.', 400);
            }
            $params[] = $id;
            $stmt = $db->prepare("UPDATE departments SET " . implode(', ', $fields) . " WHERE id = ?");
            $stmt->execute($params);
            Response::success('Department updated.');
        } catch (Exception $e) {
            Response::serverError('Unable to update department.');
        }
    }

    public function deleteDepartment(int $id): void {
        try {
            $db = Database::getConnection();
            $stmt = $db->prepare("DELETE FROM departments WHERE id = ?");
            $stmt->execute([$id]);
            Response::success('Department deleted.');
        } catch (Exception $e) {
            Response::serverError('Unable to delete department.');
        }
    }
}
