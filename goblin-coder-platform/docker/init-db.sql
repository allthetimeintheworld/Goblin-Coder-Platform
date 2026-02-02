-- Database initialization script
-- This runs when the PostgreSQL container is first created

-- Create test database for running tests
CREATE DATABASE goblin_db_test;

-- Grant permissions
GRANT ALL PRIVILEGES ON DATABASE goblin_db_test TO goblin_user;

-- Add any initial extensions needed
\c goblin_db;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

\c goblin_db_test;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
