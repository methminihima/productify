<?php
// Home page
session_start();
if (!isset($_SESSION['user_id'])) {
    header('Location: /Login/index.php');
    exit;
}

echo "<h1>Welcome to the Home Page</h1>";
echo "<p>You are logged in as: " . htmlspecialchars($_SESSION['user_name']) . "</p>";
