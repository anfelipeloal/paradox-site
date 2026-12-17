-- CreateTable
CREATE TABLE `Seeder` (
    `name` VARCHAR(191) NOT NULL,
    `checksum` CHAR(64) NOT NULL,
    `appliedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`name`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
