<?php
// backend/scripts/test_api.php

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/TokenHelper.php';
require_once __DIR__ . '/../validators/ContactValidator.php';
require_once __DIR__ . '/../models/User.php';
require_once __DIR__ . '/../models/Enquiry.php';
require_once __DIR__ . '/../models/Setting.php';
require_once __DIR__ . '/../models/ActivityLog.php';
require_once __DIR__ . '/../models/Department.php';

echo "=== AB SUPER MARKET BACKEND UNIT & INTEGRATION TESTS ===\n\n";

// Test 1: Public settings
echo "1. Testing Public Settings Model...";
$settingModel = new Setting();
$settings = $settingModel->getPublicSettings();
assert($settings['business_name'] === 'AB SUPER MARKET', "Business name matches");
assert($settings['phone'] === '+91 97919 14224', "Phone matches");
echo " [PASSED]\n";

// Test 2: Validation
echo "2. Testing Contact Validation...";
$invalidData = [
    'full_name' => 'A',
    'phone'     => '1234',
    'email'     => 'invalid-email',
    'subject'   => 'Hi',
    'message'   => 'Short',
    'consent'   => false
];
$errors = ContactValidator::validate($invalidData);
assert(count($errors) === 6, "All 6 validations caught properly");

$validData = [
    'full_name' => 'Karthik Subramaniam',
    'phone'     => '+91 9876543210',
    'email'     => 'karthik@example.com',
    'subject'   => 'Bulk Grocery Enquiry for Family Function',
    'message'   => 'We are looking to purchase grocery and fresh vegetables in bulk next week.',
    'consent'   => true
];
$clean = ContactValidator::sanitize($validData);
$validErrors = ContactValidator::validate($validData);
assert(empty($validErrors), "Valid data passes validation");
echo " [PASSED]\n";

// Test 3: Insert Contact Enquiry into MySQL
echo "3. Testing Enquiry Creation & DB Persistence...";
$enquiryModel = new Enquiry();
$created = $enquiryModel->create($clean, '127.0.0.1');
assert(!empty($created['id']), "Enquiry ID generated");
assert(str_starts_with($created['enquiry_number'], 'AB-'), "Enquiry number formatted correctly");
assert($created['status'] === 'NEW', "Default status is NEW");
echo " [PASSED] (Created enquiry: {$created['enquiry_number']})\n";

// Test 4: Admin Authentication
echo "4. Testing Admin Authentication...";
$userModel = new User();
$adminUser = $userModel->findByUsername('admin');
assert($adminUser !== null, "Admin user exists in MySQL");
assert(password_verify('Admin@12345', $adminUser['password_hash']), "BCrypt password verification succeeded");

$token = TokenHelper::generate([
    'user_id'  => $adminUser['id'],
    'username' => $adminUser['username'],
    'role'     => $adminUser['role']
]);
$decoded = TokenHelper::verify($token);
assert($decoded['username'] === 'admin', "Token verify payload matches");
echo " [PASSED]\n";

// Test 5: Enquiry Status & Notes Update
echo "5. Testing Enquiry Status & Admin Notes Update...";
$updateStatusSuccess = $enquiryModel->updateStatus($created['id'], 'IN_PROGRESS');
assert($updateStatusSuccess === true, "Status updated to IN_PROGRESS");

$updateNotesSuccess = $enquiryModel->updateNotes($created['id'], 'Called customer, quote shared via WhatsApp.');
assert($updateNotesSuccess === true, "Admin notes updated");

$fetched = $enquiryModel->getById($created['id']);
assert($fetched['status'] === 'IN_PROGRESS', "Status verified in database");
assert(str_contains($fetched['admin_notes'], 'quote shared'), "Notes verified in database");
echo " [PASSED]\n";

// Test 6: Dashboard Statistics
echo "6. Testing Dashboard Statistics from MySQL...";
$stats = $enquiryModel->getStats();
assert($stats['total'] >= 1, "Total count > 0");
assert($stats['in_progress'] >= 1, "In progress count updated");
echo " [PASSED] (Total: {$stats['total']}, New: {$stats['new']}, In Progress: {$stats['in_progress']})\n";

// Test 7: Activity Log
echo "7. Testing Activity Logging...";
$log = new ActivityLog();
$log->log($adminUser['id'], 'TEST_ACTION', 'Backend integration test completed.');
$recentLogs = $log->getRecent(3);
assert(!empty($recentLogs), "Activity logs retrieved");
echo " [PASSED]\n";

// Test 8: MySQL Departments Table & Serving
echo "8. Testing MySQL Departments Model & Storage...";
$deptModel = new Department();
$depts = $deptModel->getAll(true);
assert(count($depts) === 22, "Exactly 22 departments retrieved from MySQL");
assert(!empty($depts[0]['image_url']), "Department has image_url stored in database");
echo " [PASSED] (22 Categories loaded from database)\n";

echo "\nALL 8 BACKEND TESTS PASSED WITH 100% SUCCESS!\n";
