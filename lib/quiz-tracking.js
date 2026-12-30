"use client";
import { useCallback, useEffect, useRef } from "react";

// Counts quiz progress: question seen, question answered, quiz finished.
// It sends the question number, never the answer or any contact detail. The
// attempt id is random and only groups the steps of one visit to the quiz.
export function useQuizTracking({ quiz, step, answered, ready = true, finished = false, storageKey = null }) {
  const attempt = useRef(null);

  const send = useCallback((event, number) => {
    try {
      if (!attempt.current && storageKey) attempt.current = localStorage.getItem(storageKey);
      if (!attempt.current) {
        attempt.current = crypto.randomUUID();
        if (storageKey) localStorage.setItem(storageKey, attempt.current);
      }
      void fetch("/api/quiz-progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({ attempt: attempt.current, quiz, event, step: number, locale: document.documentElement.lang }),
      }).catch(() => {});
    } catch {}
  }, [quiz, storageKey]);

  useEffect(() => {
    if (ready && !finished) send("view", step + 1);
  }, [ready, finished, step, send]);

  useEffect(() => {
    if (ready && !finished && answered) send("answer", step + 1);
  }, [ready, finished, answered, step, send]);

  return {
    trackDone: () => send("done", step + 1),
    restart: () => {
      attempt.current = null;
      try { if (storageKey) localStorage.removeItem(storageKey); } catch {}
    },
  };
}
