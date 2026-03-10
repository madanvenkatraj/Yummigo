-- SQL script to create an admin user
-- Run this in your MySQL database

USE food_delivery;

-- Insert admin user
INSERT INTO users (name, email, password, role) 
VALUES ('Admin User', 'admin@fooddelivery.com', 'admin123', 'admin');

-- Verify the admin user was created
SELECT * FROM users WHERE role = 'admin'; 