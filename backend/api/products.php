<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Content-Type: application/json");

$pdo = new PDO(
    "mysql:host=mysql;dbname=myappdb;charset=utf8",
    "root",
    "password"
);

$stmt = $pdo->query("SELECT id, name, price FROM products");
echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
