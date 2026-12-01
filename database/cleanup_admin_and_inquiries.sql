-- ==============================================================================
-- AB SUPER MARKET - SAFE DATABASE CLEANUP SCRIPT
-- Removes Admin Role & Customer Inquiry / Enquiry database objects exclusively.
-- Preserves `website_settings` and `departments` for the public landing page.
-- ==============================================================================

USE `ab_supermarket`;

-- 1. Drop foreign key on `activity_logs` if it still exists
SET @fk_exists := (
  SELECT COUNT(*)
  FROM information_schema.TABLE_CONSTRAINTS
  WHERE CONSTRAINT_SCHEMA = DATABASE()
    AND TABLE_NAME = 'activity_logs'
    AND CONSTRAINT_NAME = 'fk_activity_admin'
    AND CONSTRAINT_TYPE = 'FOREIGN KEY'
);
SET @drop_fk_sql := IF(
  @fk_exists > 0,
  'ALTER TABLE `activity_logs` DROP FOREIGN KEY `fk_activity_admin`',
  'SELECT 1'
);
PREPARE stmt_drop_fk FROM @drop_fk_sql;
EXECUTE stmt_drop_fk;
DEALLOCATE PREPARE stmt_drop_fk;

-- 2. Drop exclusive Admin & Customer Inquiry tables in dependency order
DROP TABLE IF EXISTS `activity_logs`;
DROP TABLE IF EXISTS `contact_enquiries`;
DROP TABLE IF EXISTS `admin_users`;
