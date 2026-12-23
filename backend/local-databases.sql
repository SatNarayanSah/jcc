-- Run once as a MySQL administrator, for example:
--   mysql -u root -p < local-databases.sql
-- Before running, replace CHANGE_ME with the DB_PASSWORD value from backend/.env.
CREATE DATABASE IF NOT EXISTS jcc CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
CREATE DATABASE IF NOT EXISTS jcc_test CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
CREATE DATABASE IF NOT EXISTS jcc_e2e CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;

-- One local account limited to these three databases. In production, grant only `jcc`.
CREATE USER IF NOT EXISTS 'jcc'@'localhost' IDENTIFIED BY 'CHANGE_ME';
GRANT ALL PRIVILEGES ON jcc.* TO 'jcc'@'localhost';
GRANT ALL PRIVILEGES ON jcc_test.* TO 'jcc'@'localhost';
GRANT ALL PRIVILEGES ON jcc_e2e.* TO 'jcc'@'localhost';
