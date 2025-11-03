# PHP backend (login / registration)

This small backend contains PHP endpoints for demonstration: `register.php` and `login.php`, plus a PDO connection helper `db.php`.

Quick setup
1. Create the database and table. In MySQL Workbench, open `sql/create_db.sql` and run it. This will create the `php_testing` database and the `users` table.
2. Configure DB credentials in `backend/db.php` (variables at the top: `$DB_HOST`, `$DB_NAME`, `$DB_USER`, `$DB_PASS`).
3. Run a PHP dev server from the project root or serve `backend/` from your PHP-enabled web server.

   Example (from project root):

   ```cmd
   cd backend
   php -S localhost:8000
   ```

   After that endpoints will be available at:
   - http://localhost:8000/register.php
   - http://localhost:8000/login.php

Testing with curl (Windows cmd.exe)

```cmd
curl -X POST http://localhost:8000/register.php -H "Content-Type: application/json" -d "{\"name\":\"Alice\",\"email\":\"alice@example.com\",\"password\":\"secret123\"}"

curl -X POST http://localhost:8000/login.php -H "Content-Type: application/json" -d "{\"email\":\"alice@example.com\",\"password\":\"secret123\"}"
```

Notes
- The endpoints return JSON and set CORS headers allowing Vite's default dev origin `http://localhost:5173`. Adjust `Access-Control-Allow-Origin` in the PHP files if your frontend runs elsewhere.
- Passwords are hashed with PHP's `password_hash()` and verified with `password_verify()`.
- For production, disable `display_errors`, use proper HTTPS, and move DB credentials into environment variables or a secure config outside the repo.
