<?php
// INTENTIONALLY VULNERABLE: local scanner test fixture only.
$db = new mysqli("127.0.0.1", "demo", "demo", "demo_db");

$userId = $_GET["id"] ?? "1";

// SQL injection: user input is concatenated into SQL.
$sql = "SELECT username, email FROM users WHERE id = " . $userId;
$result = $db->query($sql);

// XSS: database content is emitted without HTML escaping.
if ($result && ($row = $result->fetch_assoc())) {
    echo "<h1>Welcome " . $row["username"] . "</h1>";
}

// Path traversal: user controls the file path.
if (isset($_GET["file"])) {
    $requestedFile = __DIR__ . "/uploads/" . $_GET["file"];
    if (file_exists($requestedFile)) {
        echo file_get_contents($requestedFile);
    }
}

// Hard-coded secret for secret-scanner testing (fake value).
define("APP_SECRET", "demo_secret_DO_NOT_USE_123456789");
