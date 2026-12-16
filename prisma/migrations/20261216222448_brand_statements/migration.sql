-- CreateTable
CREATE TABLE `BrandStatement` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `text` VARCHAR(200) NOT NULL,
    `position` INTEGER NOT NULL,

    UNIQUE INDEX `BrandStatement_position_key`(`position`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
