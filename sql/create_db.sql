-- create_db.sql
-- Run this in MySQL / MySQL Workbench to create the database and users table.

-- NOTE: This project uses the database name `phptesting` by default in backend/db.php
CREATE DATABASE IF NOT EXISTS `phptesting` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `phptesting`;

CREATE TABLE IF NOT EXISTS `users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
