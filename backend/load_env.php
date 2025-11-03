<?php
// Simple .env loader (no external libs). Loads key=value lines into getenv() and $_ENV.
// Place a `.env` file in the same folder as this script (backend/.env).

declare(strict_types=1);

$envFile = __DIR__ . '/.env';
if (!is_readable($envFile)) {
    return; // nothing to do
}

$lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
foreach ($lines as $line) {
    $line = trim($line);
    if ($line === '' || strpos($line, '#') === 0) continue;
    // split on first '='
    if (!strpos($line, '=')) continue;
    [$name, $value] = explode('=', $line, 2);
    $name = trim($name);
    $value = trim($value);
    // strip surrounding quotes
    if ((str_starts_with($value, '"') && str_ends_with($value, '"')) || (str_starts_with($value, "'") && str_ends_with($value, "'"))) {
        $value = substr($value, 1, -1);
    }
    putenv("{$name}={$value}");
    $_ENV[$name] = $value;
}
