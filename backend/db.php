<?php
// Simple PDO-based DB connection. Configure the variables below for your environment.
// Usage: require_once __DIR__ . '/db.php'; then use $pdo

declare(strict_types=1);

$displayErrors = getenv('PHP_DISPLAY_ERRORS');
error_reporting(E_ALL);
ini_set('display_errors', $displayErrors ? $displayErrors : '0'); // set to '1' for debugging in dev

$loader = __DIR__ . '/load_env.php';
if (is_readable($loader)) {
    require_once $loader;
}

// -- DEFAULTS (can be overridden by environment variables) --
$DB_HOST = getenv('DB_HOST') ?: '127.0.0.1';
$DB_PORT = getenv('DB_PORT') ?: '';
$DB_NAME = getenv('DB_NAME') ?: 'phptesting';
$DB_USER = getenv('DB_USER') ?: 'root';
$DB_PASS = getenv('DB_PASS') ?: '';
$DB_CHAR = getenv('DB_CHAR') ?: 'utf8mb4';

// If user passed host with port (eg. 127.0.0.1:3306), split it
if (strpos($DB_HOST, ':') !== false && $DB_PORT === '') {
    [$h, $p] = explode(':', $DB_HOST, 2);
    if (is_numeric($p)) {
        $DB_HOST = $h;
        $DB_PORT = $p;
    }
}

// Build DSN with optional port
$dsn = 'mysql:host=' . $DB_HOST . ($DB_PORT ? ';port=' . $DB_PORT : '') . ';dbname=' . $DB_NAME . ';charset=' . $DB_CHAR;
$options = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
];

try {
    $pdo = new PDO($dsn, $DB_USER, $DB_PASS, $options);
} catch (PDOException $e) {
    // Return a JSON error for API consumers
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode(['error' => 'Database connection failed']);
    exit;
}

?>
