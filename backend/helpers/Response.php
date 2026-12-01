<?php
// backend/helpers/Response.php

class Response {
    public static function json(bool $success, string $message, mixed $data = null, int $statusCode = 200, array $errors = []): void {
        http_response_code($statusCode);
        header('Content-Type: application/json; charset=UTF-8');

        $response = [
            'success' => $success,
            'message' => $message,
            'data'    => $data ?? new stdClass()
        ];

        if (!empty($errors)) {
            $response['errors'] = $errors;
        }

        echo json_encode($response, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        exit;
    }

    public static function success(string $message, mixed $data = null, int $statusCode = 200): void {
        self::json(true, $message, $data, $statusCode);
    }

    public static function error(string $message, int $statusCode = 400, array $errors = []): void {
        self::json(false, $message, null, $statusCode, $errors);
    }

    public static function unauthorized(string $message = 'Unauthorized access'): void {
        self::json(false, $message, null, 401);
    }

    public static function forbidden(string $message = 'Forbidden'): void {
        self::json(false, $message, null, 403);
    }

    public static function notFound(string $message = 'Resource not found'): void {
        self::json(false, $message, null, 404);
    }

    public static function serverError(string $message = 'An unexpected server error occurred'): void {
        self::json(false, $message, null, 500);
    }
}
