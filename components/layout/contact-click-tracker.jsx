"use client";

import { useEffect } from "react";

// One listener for the whole site: any wa.me or mailto link is counted, in
// every language, including links added to pages or blog posts later on.
function channelOf(link) {
  const href = link.getAttribute("href") || "";
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) return "whatsapp";
  if (/^mailto:/i.test(href)) return "email";
  return null;
}

function buttonOf(link, path) {
  if (link.classList.contains("fixed")) return "floating";
  if (link.closest("footer")) return "footer";
  const page = path.replace(/^\/(es|pt|fr|it)(?=\/|$)/, "");
  if (page.startsWith("/tours/")) return "tour";
  if (page.startsWith("/quiz-discovery")) return "quiz-result";
  if (page.startsWith("/quiz")) return "quiz";
  if (page.startsWith("/contact") || page.startsWith("/talk-to-human")) return "contact";
  if (page.startsWith("/corporate-events")) return "corporate";
  if (page.startsWith("/faq")) return "faq";
  if (page.startsWith("/start")) return "start";
  if (page.startsWith("/blog")) return "blog";
  return "other";
}

export function ContactClickTracker() {
  useEffect(() => {
    function onClick(event) {
      if (event.type === "auxclick" && event.button !== 1) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      const channel = link && channelOf(link);
      if (!channel) return;
      const page = window.location.pathname;
      try {
        void fetch("/api/contact-click", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify({ channel, button: buttonOf(link, page), page, locale: document.documentElement.lang }),
        }).catch(() => {});
      } catch {}
    }
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  return null;
}
