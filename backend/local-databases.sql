-- Databases for the automated tests. Run once with a role that may create databases, for example:
--   psql "postgresql://..." -f local-databases.sql
-- The tests erase and rebuild these two databases and refuse to touch any other.
CREATE DATABASE jcc_test;
CREATE DATABASE jcc_e2e;
