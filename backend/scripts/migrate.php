<?php
// backend/scripts/migrate.php

require_once __DIR__ . '/../config/database.php';

echo "Running migrations for AB Super Market...\n";

try {
    $migrateOptions = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::MYSQL_ATTR_MULTI_STATEMENTS => true
    ];
    $sslCa = getenv('DB_SSL_CA');
    $useSsl = filter_var(getenv('DB_SSL') ?: 'false', FILTER_VALIDATE_BOOLEAN);
    if ($sslCa && file_exists($sslCa)) {
        $migrateOptions[PDO::MYSQL_ATTR_SSL_CA] = $sslCa;
    } elseif ($useSsl && file_exists('/etc/ssl/certs/ca-certificates.crt')) {
        $migrateOptions[PDO::MYSQL_ATTR_SSL_CA] = '/etc/ssl/certs/ca-certificates.crt';
    }

    // First connect without DB selected to ensure database exists
    $rawPdo = new PDO(
        "mysql:host=" . DB_HOST . ";port=" . DB_PORT . ";charset=" . DB_CHARSET,
        DB_USER,
        DB_PASS,
        $migrateOptions
    );

    $schemaFile = __DIR__ . '/../../database/schema.sql';
    if (!file_exists($schemaFile)) {
        throw new Exception("schema.sql not found at: $schemaFile");
    }
    $schemaSql = file_get_contents($schemaFile);
    $rawPdo->exec($schemaSql);
    echo "✓ Schema executed successfully (ab_supermarket database & tables created).\n";

    $seedFile = __DIR__ . '/../../database/seed.sql';
    if (!file_exists($seedFile)) {
        throw new Exception("seed.sql not found at: $seedFile");
    }
    $seedSql = file_get_contents($seedFile);
    $rawPdo->exec($seedSql);
    echo "✓ Seed data executed successfully (public settings & departments inserted).\n";

    $cleanupFile = __DIR__ . '/../../database/cleanup_admin_and_inquiries.sql';
    if (file_exists($cleanupFile)) {
        $cleanupSql = file_get_contents($cleanupFile);
        $rawPdo->exec($cleanupSql);
        echo "✓ Legacy cleanup verified (no admin or inquiry tables present).\n";
    }

    echo "\nDatabase migration completed successfully!\n";
} catch (Exception $e) {
    echo "Migration failed: " . $e->getMessage() . "\n";
    exit(1);
}
