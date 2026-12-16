-- One database per use, so automated tests never touch development data.
CREATE DATABASE IF NOT EXISTS paradox_test;
CREATE DATABASE IF NOT EXISTS paradox_browser_test;

-- Prisma creates and drops a temporary database when it writes a migration.
GRANT ALL PRIVILEGES ON *.* TO 'paradox'@'%';
