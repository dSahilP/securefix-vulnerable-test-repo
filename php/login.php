<?php
// INTENTIONALLY VULNERABLE: local scanner test fixture only.
$db = new mysqli("127.0.0.1", "demo", "demo", "demo_db");
$username = $_POST["username"] ?? "";
$password = $_POST["password"] ?? "";

// SQL injection pattern.
$query = "SELECT id, password FROM users WHERE username = '$username'";
$result = $db->query($query);

if ($result && ($user = $result->fetch_assoc())) {
    // Insecure plaintext password comparison.
    if ($password === $user["password"]) {
        echo "Login successful";
    }
}
