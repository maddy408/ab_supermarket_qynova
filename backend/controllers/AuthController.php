<?php
// backend/controllers/AuthController.php

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../helpers/TokenHelper.php';
require_once __DIR__ . '/../models/User.php';
require_once __DIR__ . '/../models/ActivityLog.php';
require_once __DIR__ . '/../middleware/AuthMiddleware.php';

class AuthController {
    public function login(): void {
        $rawInput = file_get_contents('php://input');
        $data = json_decode($rawInput, true);

        $username = trim($data['username'] ?? '');
        $password = (string)($data['password'] ?? '');

        if (empty($username) || empty($password)) {
            Response::error('Both username and password are required.', 422);
        }

        // Basic rate limit check based on IP and temp file
        $ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
        $rateLimitFile = sys_get_temp_dir() . '/ab_login_' . md5($ip) . '.json';
        $attempts = [];
        if (file_exists($rateLimitFile)) {
            $attempts = json_decode(file_get_contents($rateLimitFile), true) ?: [];
            // Keep attempts within the last 15 minutes
            $attempts = array_filter($attempts, fn($timestamp) => $timestamp > time() - 900);
        }

        if (count($attempts) >= 10) {
            Response::error('Too many failed login attempts. Please wait 15 minutes before trying again.', 429);
        }

        $userModel = new User();
        $user = $userModel->findByUsername($username);

        if (!$user || !password_verify($password, $user['password_hash'])) {
            $attempts[] = time();
            file_put_contents($rateLimitFile, json_encode($attempts));

            Response::error('Invalid credentials. Please verify your username and password.', 401);
        }

        if ($user['status'] !== 'active') {
            Response::forbidden('Your account is currently disabled. Please contact the administrator.');
        }

        // Clear rate limiting on success
        if (file_exists($rateLimitFile)) {
            @unlink($rateLimitFile);
        }

        // Generate token
        $token = TokenHelper::generate([
            'user_id'  => (int)$user['id'],
            'username' => $user['username'],
            'name'     => $user['name'],
            'role'     => $user['role']
        ], 86400 * 7); // 7 days

        $userModel->updateLastLogin((int)$user['id']);

        $log = new ActivityLog();
        $log->log((int)$user['id'], 'LOGIN', "Administrator '{$user['username']}' logged in successfully.");

        Response::success('Login successful.', [
            'token' => $token,
            'user'  => [
                'id'       => (int)$user['id'],
                'name'     => $user['name'],
                'username' => $user['username'],
                'email'    => $user['email'],
                'role'     => $user['role']
            ]
        ]);
    }

    public function logout(): void {
        try {
            $user = AuthMiddleware::authenticate();
            $log = new ActivityLog();
            $log->log((int)$user['user_id'], 'LOGOUT', "Administrator '{$user['username']}' logged out.");
        } catch (Exception $e) {
            // Ignore if already expired
        }

        Response::success('Logged out successfully.');
    }

    public function profile(): void {
        $authUser = AuthMiddleware::authenticate();
        $userModel = new User();
        $profile = $userModel->findById((int)$authUser['user_id']);

        if (!$profile) {
            Response::notFound('User account not found.');
        }

        Response::success('Profile retrieved.', $profile);
    }
}
