<?php
// backend/scripts/test_api.php

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../models/Setting.php';
require_once __DIR__ . '/../models/Department.php';

echo "=== AB SUPER MARKET BACKEND UNIT & INTEGRATION TESTS ===\n\n";

// Test 1: Public settings
echo "1. Testing Public Settings Model...";
$settingModel = new Setting();
$settings = $settingModel->getPublicSettings();
assert($settings['business_name'] === 'AB SUPER MARKET', "Business name matches");
assert($settings['phone'] === '+91 97919 14224', "Phone matches");
echo " [PASSED]\n";

// Test 2: MySQL Departments Table & Asset Paths
echo "2. Testing MySQL Departments Model & Image Paths...";
$deptModel = new Department();
$depts = $deptModel->getAll(true);
assert(count($depts) === 22, "Exactly 22 departments retrieved from MySQL");
assert(!empty($depts[0]['image_url']), "Department has image_url stored in database");
$singleDept = $deptModel->getById((int)$depts[0]['id']);
assert($singleDept !== null && $singleDept['code'] === $depts[0]['code'], "Single department lookup works");
echo " [PASSED] (22 Categories loaded from database)\n";

// Test 3: Database Cleanup Integrity Check
echo "3. Verifying Removed Tables & Database Integrity...";
$pdo = Database::getConnection();
$tables = $pdo->query("SHOW TABLES")->fetchAll(PDO::FETCH_COLUMN);
assert(!in_array('admin_users', $tables, true), "admin_users table removed");
assert(!in_array('contact_enquiries', $tables, true), "contact_enquiries table removed");
assert(!in_array('activity_logs', $tables, true), "activity_logs table removed");
assert(in_array('website_settings', $tables, true), "website_settings table exists");
assert(in_array('departments', $tables, true), "departments table exists");
echo " [PASSED]\n";

echo "\nALL 3 BACKEND TESTS PASSED WITH 100% SUCCESS!\n";
