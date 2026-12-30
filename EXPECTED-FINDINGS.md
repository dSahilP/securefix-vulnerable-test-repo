# Expected findings (scanner validation guide)

These are intentionally insecure test cases. Exact rule IDs and severity vary by scanner.

## PHP
- `php/vulnerable.php`: SQL query built by string concatenation (SQL injection); output without contextual escaping (XSS); user-controlled file path (path traversal); hard-coded application secret.
- `php/login.php`: weak demo password check and SQL injection pattern.

## Python
- `python/app.py`: SQL string concatenation; shell command assembled from user input; unsafe pickle deserialization; user-controlled path; debug server setting; hard-coded secret.

## React / JavaScript
- `react-app/src/App.jsx`: raw HTML injection with `dangerouslySetInnerHTML`; unsafe link destination; DOM HTML assignment.
- `react-app/src/utils.js`: hard-coded token; `Math.random()` used for a security-sensitive-looking identifier.

## Configuration and dependencies
- `config/.env.example`: placeholder secret (not a real credential).
- `config/docker-compose.yml`: debug mode and broad port exposure for scanner detection.
- `config/Dockerfile`: root user.
- `python/requirements.txt` and `react-app/package.json`: intentionally old versions for dependency-scanner exercises. Confirm advisories against your scanner's current database.

## Validation note
A finding is useful only when it points to the correct source location and explains the security impact. Do not expect every scanner to flag every sample.
