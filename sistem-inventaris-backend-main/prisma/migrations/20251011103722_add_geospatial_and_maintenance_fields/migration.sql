-- CreateTable
CREATE TABLE `rambu` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(255) NOT NULL,
    `description` TEXT NULL,
    `location` VARCHAR(255) NOT NULL,
    `direction` VARCHAR(50) NOT NULL,
    `signType` VARCHAR(50) NULL,
    `condition` ENUM('Baik', 'Rusak', 'Perlu_Perbaikan', 'Unknown') NOT NULL DEFAULT 'Unknown',
    `quantity` INTEGER NOT NULL,
    `classification` VARCHAR(100) NULL,
    `inventoryType` VARCHAR(191) NOT NULL DEFAULT 'point',
    `startLatitude` DOUBLE NOT NULL,
    `startLongitude` DOUBLE NOT NULL,
    `endLatitude` DOUBLE NULL,
    `endLongitude` DOUBLE NULL,
    `lengthMeters` DOUBLE NULL,
    `installed_date` DATETIME(3) NULL,
    `last_maintenance_date` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `rambu_name_idx`(`name`),
    INDEX `rambu_location_idx`(`location`),
    INDEX `rambu_direction_idx`(`direction`),
    INDEX `rambu_signType_idx`(`signType`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `User` (
    `id` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `role` ENUM('Admin', 'Teknisi') NOT NULL DEFAULT 'Teknisi',
    `phoneNumber` VARCHAR(20) NULL,
    `division` VARCHAR(100) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `User_email_key`(`email`),
    INDEX `User_email_idx`(`email`),
    INDEX `User_role_idx`(`role`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
