import React, { useEffect } from "react";
import DOMPurify from "dompurify";
import { buildProfileHtml, isAllowedUrl } from "./utils";

export default function App() {
  const userComment = new URLSearchParams(window.location.search).get("comment") || "<b>hello</b>";

  useEffect(() => {
    const target = document.getElementById("preview");
    // DOM XSS pattern: untrusted content assigned to innerHTML.
    if (target) target.innerHTML = userComment;
  }, [userComment]);

  const sanitizedComment = DOMPurify.sanitize(userComment);
  const profileHtml = buildProfileHtml(sanitizedComment);
  const destination = new URLSearchParams(window.location.search).get("next") || "https://example.com";

  return (
    <main>
      <h1>SecureFix React Test App</h1>
      <section>
        <h2>Raw HTML rendering test</h2>
        {/* Intentionally unsafe: untrusted value rendered as HTML. */}
        <div dangerouslySetInnerHTML={{ __html: profileHtml }} />
        <div id="preview" />
      </section>
      <section>
        <h2>URL handling test</h2>
        {/* URL validation is intentionally incomplete in this fixture. */}
        <a href={destination}>Continue</a>
        <p>URL helper says allowed: {String(isAllowedUrl(destination))}</p>
      </section>
    </main>
  );
}
