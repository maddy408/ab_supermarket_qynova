<?php
// backend/middleware/AuthMiddleware.php

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../helpers/TokenHelper.php';

class AuthMiddleware {
    public static function authenticate(): array {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? '';

        if (!$authHeader && isset($_SERVER['HTTP_AUTHORIZATION'])) {
            $authHeader = $_SERVER['HTTP_AUTHORIZATION'];
        }

        if (empty($authHeader) || !preg_match('/Bearer\s(\S+)/', $authHeader, $matches)) {
            Response::unauthorized('Authentication token missing or invalid format.');
        }

        $token = $matches[1];
        $payload = TokenHelper::verify($token);

        if (!$payload || !isset($payload['user_id'])) {
            Response::unauthorized('Session expired or invalid token. Please log in again.');
        }

        return $payload;
    }
}
