# SecureFix Vulnerability Test Repository

A deliberately vulnerable, **local-only training repository** for testing SAST, dependency, secret, and configuration scanning across PHP, Python, JavaScript, and React.

> Warning: This repository intentionally contains insecure patterns. Do not deploy it, expose it to the internet, or use real credentials/data. Use it only in an isolated test repository/environment.

## Included samples

| Area | Examples |
|---|---|
| PHP | SQL injection, reflected/stored XSS patterns, unsafe file path handling, weak password comparison, hard-coded secret |
| Python | SQL injection, command injection pattern, unsafe deserialization, path traversal, debug mode, hard-coded secret |
| React / JavaScript | `dangerouslySetInnerHTML`, unsafe URL handling, DOM XSS pattern, hard-coded token, insecure randomness |
| Dependencies | Deliberately outdated/demo dependency manifests for dependency-scanner testing |
| Configuration | Overly permissive CORS, debug configuration, container running as root |

## Quick start

1. Create a new **private** GitHub repository, for example `securefix-vulnerability-lab`.
2. Upload or push the contents of this folder.
3. Run SecureFix against the repository using read-only scanning first.
4. Review each finding manually; expected findings are documented in `EXPECTED-FINDINGS.md`.

## Run examples safely

- PHP: `php -S 127.0.0.1:8081 -t php`
- Python: `python -m venv .venv`, activate it, then `pip install -r python/requirements.txt`
- React: from `react-app/`, run `npm install` and `npm run dev`

Keep all services bound to localhost. Some samples are intentionally unsafe and should not be used with untrusted input.

## Suggested scanner validation

Test these separately:
- SAST / code pattern detection
- Secret scanning
- Dependency vulnerability scanning (results depend on scanner database and current advisory data)
- Container / configuration scanning
- Severity, file/line accuracy, deduplication, and remediation suggestions

The package versions are test fixtures, not recommendations. Scanner results may change as vulnerability databases are updated.
