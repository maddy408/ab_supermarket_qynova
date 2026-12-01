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

// Handle direct image file serving from backend /uploads/departments/
if (str_starts_with($uri, '/uploads/departments/')) {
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

// Routing table
try {
    // 1. Health check
    if ($uri === '/api/health' && $method === 'GET') {
        Response::success('AB Super Market REST API is operational.', [
            'status'    => 'healthy',
            'timestamp' => date('c'),
            'php'       => PHP_VERSION
        ]);
    }

    // 2. Public Contact Enquiry Submission
    if ($uri === '/api/contact' && $method === 'POST') {
        require_once __DIR__ . '/../controllers/ContactController.php';
        (new ContactController())->submit();
    }

    // 3. Public Website Settings
    if ($uri === '/api/settings/public' && $method === 'GET') {
        require_once __DIR__ . '/../controllers/SettingsController.php';
        (new SettingsController())->getPublic();
    }

    // 4. Public Department Categories (from MySQL database)
    if ($uri === '/api/departments' && $method === 'GET') {
        require_once __DIR__ . '/../controllers/DepartmentController.php';
        (new DepartmentController())->publicIndex();
    }

    if (preg_match('#^/api/departments/(\d+)$#', $uri, $matches) && $method === 'GET') {
        require_once __DIR__ . '/../controllers/DepartmentController.php';
        (new DepartmentController())->show((int)$matches[1]);
    }

    // 5. Admin Auth
    if ($uri === '/api/admin/login' && $method === 'POST') {
        require_once __DIR__ . '/../controllers/AuthController.php';
        (new AuthController())->login();
    }

    if ($uri === '/api/admin/logout' && $method === 'POST') {
        require_once __DIR__ . '/../controllers/AuthController.php';
        (new AuthController())->logout();
    }

    if ($uri === '/api/admin/profile' && $method === 'GET') {
        require_once __DIR__ . '/../controllers/AuthController.php';
        (new AuthController())->profile();
    }

    // 6. Admin Dashboard Statistics
    if ($uri === '/api/admin/dashboard-stats' && $method === 'GET') {
        require_once __DIR__ . '/../controllers/AdminEnquiryController.php';
        (new AdminEnquiryController())->getDashboardStats();
    }

    // 7. Admin Settings Update
    if ($uri === '/api/admin/settings' && ($method === 'PUT' || $method === 'POST')) {
        require_once __DIR__ . '/../controllers/SettingsController.php';
        (new SettingsController())->update();
    }

    // 8. Admin Enquiry List
    if ($uri === '/api/admin/enquiries' && $method === 'GET') {
        require_once __DIR__ . '/../controllers/AdminEnquiryController.php';
        (new AdminEnquiryController())->index();
    }

    // 9. Admin Enquiry Specific Routes
    if (preg_match('#^/api/admin/enquiries/(\d+)$#', $uri, $matches)) {
        $id = (int)$matches[1];
        require_once __DIR__ . '/../controllers/AdminEnquiryController.php';
        $controller = new AdminEnquiryController();

        if ($method === 'GET') {
            $controller->show($id);
        } elseif ($method === 'DELETE') {
            $controller->delete($id);
        }
    }

    if (preg_match('#^/api/admin/enquiries/(\d+)/status$#', $uri, $matches)) {
        $id = (int)$matches[1];
        if ($method === 'PATCH' || $method === 'POST') {
            require_once __DIR__ . '/../controllers/AdminEnquiryController.php';
            (new AdminEnquiryController())->updateStatus($id);
        }
    }

    if (preg_match('#^/api/admin/enquiries/(\d+)/notes$#', $uri, $matches)) {
        $id = (int)$matches[1];
        if ($method === 'PATCH' || $method === 'POST') {
            require_once __DIR__ . '/../controllers/AdminEnquiryController.php';
            (new AdminEnquiryController())->updateNotes($id);
        }
    }

    // 10. Admin Department Management
    if ($uri === '/api/admin/departments' && $method === 'GET') {
        require_once __DIR__ . '/../controllers/DepartmentController.php';
        (new DepartmentController())->adminIndex();
    }

    if ($uri === '/api/admin/departments' && $method === 'POST') {
        require_once __DIR__ . '/../controllers/DepartmentController.php';
        (new DepartmentController())->create();
    }

    if (preg_match('#^/api/admin/departments/(\d+)$#', $uri, $matches)) {
        $id = (int)$matches[1];
        require_once __DIR__ . '/../controllers/DepartmentController.php';
        $controller = new DepartmentController();

        if ($method === 'GET') {
            $controller->show($id);
        } elseif ($method === 'PUT' || $method === 'POST') {
            $controller->update($id);
        } elseif ($method === 'DELETE') {
            $controller->delete($id);
        }
    }

    // Default 404 for unmatched routes
    Response::notFound("Endpoint '$uri' not found.");

} catch (Exception $e) {
    error_log("Route Dispatch Error: " . $e->getMessage());
    Response::serverError('Unable to process your request.');
}
