-- CreateTable
CREATE TABLE `new_provinces` (
    `id` VARCHAR(191) NOT NULL,
    `code` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `new_provinces_code_key`(`code`),
    INDEX `new_provinces_name_idx`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `new_wards` (
    `id` VARCHAR(191) NOT NULL,
    `code` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `level` VARCHAR(191) NOT NULL,
    `new_province_id` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `new_wards_code_key`(`code`),
    INDEX `new_wards_new_province_id_idx`(`new_province_id`),
    INDEX `new_wards_name_idx`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `new_wards` ADD CONSTRAINT `new_wards_new_province_id_fkey` FOREIGN KEY (`new_province_id`) REFERENCES `new_provinces`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
