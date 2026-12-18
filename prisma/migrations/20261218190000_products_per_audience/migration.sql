-- Audience moves from Style to Product: Dino for men and Dino for women become two Products.
-- Existing data is kept: a Product with men's Styles becomes the men's Product, one with only
-- women's Styles becomes the women's Product, and the women's Styles of a Product that had both
-- move to a new women's Product.

-- These foreign keys use the unique indexes that change, so they are dropped first and added back at the end.
ALTER TABLE `Product` DROP FOREIGN KEY `Product_designId_fkey`;
ALTER TABLE `Style` DROP FOREIGN KEY `Style_productId_fkey`;
DROP INDEX `Product_designId_garmentTypeId_key` ON `Product`;
DROP INDEX `Style_productId_audience_fit_key` ON `Style`;

ALTER TABLE `Product` ADD COLUMN `audience` ENUM('MEN', 'WOMEN') NULL;

UPDATE `Product` p SET p.`audience` = 'MEN'
WHERE EXISTS (SELECT 1 FROM `Style` s WHERE s.`productId` = p.`id` AND s.`audience` = 'MEN');

UPDATE `Product` p SET p.`audience` = 'WOMEN'
WHERE p.`audience` IS NULL
  AND EXISTS (SELECT 1 FROM `Style` s WHERE s.`productId` = p.`id` AND s.`audience` = 'WOMEN');

-- A Product without Styles has no audience to inherit.
UPDATE `Product` SET `audience` = 'MEN' WHERE `audience` IS NULL;

INSERT INTO `Product` (`status`, `position`, `designId`, `garmentTypeId`, `audience`)
SELECT p.`status`, p.`position`, p.`designId`, p.`garmentTypeId`, 'WOMEN'
FROM `Product` p
WHERE p.`audience` = 'MEN'
  AND EXISTS (SELECT 1 FROM `Style` s WHERE s.`productId` = p.`id` AND s.`audience` = 'WOMEN');

UPDATE `Style` s
JOIN `Product` men ON men.`id` = s.`productId` AND men.`audience` = 'MEN'
JOIN `Product` women ON women.`designId` = men.`designId`
  AND women.`garmentTypeId` = men.`garmentTypeId`
  AND women.`audience` = 'WOMEN'
SET s.`productId` = women.`id`
WHERE s.`audience` = 'WOMEN';

ALTER TABLE `Product` MODIFY `audience` ENUM('MEN', 'WOMEN') NOT NULL;
ALTER TABLE `Style` DROP COLUMN `audience`;

CREATE UNIQUE INDEX `Product_designId_garmentTypeId_audience_key` ON `Product`(`designId`, `garmentTypeId`, `audience`);
CREATE UNIQUE INDEX `Style_productId_fit_key` ON `Style`(`productId`, `fit`);

ALTER TABLE `Product` ADD CONSTRAINT `Product_designId_fkey` FOREIGN KEY (`designId`) REFERENCES `Design`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE `Style` ADD CONSTRAINT `Style_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `Product`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
