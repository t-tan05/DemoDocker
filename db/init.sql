CREATE DATABASE IF NOT EXISTS myappdb;

USE myappdb;

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    price INT
);

INSERT INTO products (name, price) VALUES
('Iphone 15', 25000000),
('Samsung S24', 20000000);
