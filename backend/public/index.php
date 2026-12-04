<?php
// backend/public/index.php

// If requested file exists, let PHP built-in web server serve it directly
if (php_sapi_name() === 'cli-server') {
    $staticFile = __DIR__ . parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
    if (is_file($staticFile)) {
        return false;
    }
}

// Report all errors in dev, but avoid displaying raw HTML traces in JSON responses
error_reporting(E_ALL);
ini_set('display_errors', '0');

require_once __DIR__ . '/../middleware/CorsMiddleware.php';
require_once __DIR__ . '/../helpers/Response.php';

// Handle CORS
CorsMiddleware::handle();

// Parse requested URI and Method
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

// Handle direct image file serving from backend /uploads/
if (str_starts_with($uri, '/uploads/')) {
    $filePath = __DIR__ . $uri;
    if (file_exists($filePath) && !is_dir($filePath)) {
        $ext = strtolower(pathinfo($filePath, PATHINFO_EXTENSION));
        $mimeTypes = [
            'jpg'  => 'image/jpeg',
            'jpeg' => 'image/jpeg',
            'png'  => 'image/png',
            'webp' => 'image/webp',
            'svg'  => 'image/svg+xml',
        ];
        $contentType = $mimeTypes[$ext] ?? 'application/octet-stream';
        header("Content-Type: $contentType");
        header("Content-Length: " . filesize($filePath));
        header("Cache-Control: public, max-age=86400");
        readfile($filePath);
        exit;
    }
}

// Normalize URI (remove trailing slashes, strip index.php if present)
$uri = preg_replace('#^/index\.php#', '', $uri);
$uri = rtrim($uri, '/');
if ($uri === '') {
    $uri = '/';
}

// Global Exception Handler
set_exception_handler(function (Throwable $e) {
    error_log("Unhandled Exception: " . $e->getMessage() . " in " . $e->getFile() . ":" . $e->getLine());
    Response::serverError('An internal server error occurred. Please try again later.');
});

// Routing table (Public read-only landing page API endpoints only)
try {
    // 1. Health check
    if ($uri === '/api/health' && $method === 'GET') {
        Response::success('AB Super Market REST API is operational.', [
            'status'    => 'healthy',
            'timestamp' => date('c'),
            'php'       => PHP_VERSION
        ]);
    }

    // 2. Public Website Settings
    if ($uri === '/api/settings/public' && $method === 'GET') {
        require_once __DIR__ . '/../controllers/SettingsController.php';
        (new SettingsController())->getPublic();
    }

    // 3. Public Department Categories (from MySQL database)
    if ($uri === '/api/departments' && $method === 'GET') {
        require_once __DIR__ . '/../controllers/DepartmentController.php';
        (new DepartmentController())->publicIndex();
    }

    if (preg_match('#^/api/departments/(\d+)$#', $uri, $matches) && $method === 'GET') {
        require_once __DIR__ . '/../controllers/DepartmentController.php';
        (new DepartmentController())->show((int)$matches[1]);
    }

    // 4. Public Gallery Images
    if ($uri === '/api/gallery' && $method === 'GET') {
        require_once __DIR__ . '/../controllers/AdminController.php';
        (new AdminController())->getGallery();
    }

    // 5. Admin Login
    if ($uri === '/api/admin/login' && $method === 'POST') {
        require_once __DIR__ . '/../controllers/AdminController.php';
        (new AdminController())->login();
    }

    // 6. Protected Admin Routes
    if (str_starts_with($uri, '/api/admin/')) {
        require_once __DIR__ . '/../controllers/AdminController.php';
        AdminController::requireAuth();

        if ($uri === '/api/admin/settings' && $method === 'PUT') {
            require_once __DIR__ . '/../controllers/SettingsController.php';
            (new SettingsController())->update();
        }

        if ($uri === '/api/admin/change-password' && $method === 'POST') {
            (new AdminController())->changePassword();
        }

        if ($uri === '/api/admin/upload' && $method === 'POST') {
            (new AdminController())->uploadImage();
        }

        if ($uri === '/api/admin/gallery' && $method === 'POST') {
            (new AdminController())->addGalleryImage();
        }

        if (preg_match('#^/api/admin/gallery/(\d+)$#', $uri, $matches) && $method === 'DELETE') {
            (new AdminController())->deleteGalleryImage((int)$matches[1]);
        }

        if ($uri === '/api/admin/departments' && $method === 'POST') {
            (new AdminController())->createDepartment();
        }

        if (preg_match('#^/api/admin/departments/(\d+)$#', $uri, $matches) && $method === 'PUT') {
            (new AdminController())->updateDepartment((int)$matches[1]);
        }

        if (preg_match('#^/api/admin/departments/(\d+)$#', $uri, $matches) && $method === 'DELETE') {
            (new AdminController())->deleteDepartment((int)$matches[1]);
        }
    }

    // Default 404 for unmatched routes
    Response::notFound("Endpoint '$uri' not found.");

} catch (Exception $e) {
    error_log("Route Dispatch Error: " . $e->getMessage());
    Response::serverError('Unable to process your request.');
}
