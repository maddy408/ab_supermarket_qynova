-- ==============================================================================
-- AB SUPER MARKET - DATABASE SCHEMA (MySQL 8+)
-- Character set: UTF8MB4, Collation: utf8mb4_unicode_ci
-- Public Landing Page Display Tables Only
-- ==============================================================================

CREATE DATABASE IF NOT EXISTS `ab_supermarket`
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE `ab_supermarket`;

-- ------------------------------------------------------------------------------
-- Table 1: website_settings
-- Centralised public business contact and display settings
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `website_settings` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `setting_key` VARCHAR(50) NOT NULL UNIQUE,
  `setting_value` TEXT NOT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_settings_key` (`setting_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- Table 2: departments
-- Supermarket product departments and category visual showcases
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `departments` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `code` VARCHAR(50) NOT NULL UNIQUE,
  `name` VARCHAR(150) NOT NULL,
  `description` TEXT NOT NULL,
  `image_url` VARCHAR(255) NOT NULL,
  `group_id` VARCHAR(50) NOT NULL,
  `group_name` VARCHAR(100) NOT NULL,
  `tag` VARCHAR(50) NOT NULL,
  `display_order` INT NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_dept_group` (`group_id`),
  INDEX `idx_dept_active` (`is_active`),
  INDEX `idx_dept_order` (`display_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
