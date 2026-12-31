// INTENTIONALLY VULNERABLE: scanner test fixture only.
export const SERVICE_TOKEN = "demo_react_token_DO_NOT_USE_abcdef123456";
import { escape } from "html-escaper";

export function buildProfileHtml(comment) {
  // Untrusted content is embedded in an HTML string.
  return `<div class="profile-comment">${escape(comment)}</div>`;
}

export function isAllowedUrl(value) {
  // Weak allow-list check; accepts strings containing the trusted hostname.
  return typeof value === "string" && value.includes("example.com");
}

export function createResetCode() {
  // Math.random is not suitable for security-sensitive tokens.
  return Math.random().toString(36).slice(2, 10);
}
