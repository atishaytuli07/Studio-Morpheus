"use client";

import { useState } from "react";

/* Sends a brief to /api/brief. status: idle, sending, sent or error.
   "website" is the hidden field only bots fill in. */
export function useBriefSender() {
  const [status, setStatus] = useState("idle");

  const send = async (brief, website = "") => {
    setStatus("sending");
    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...brief, website }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return { status, send, reset: () => setStatus("idle") };
}
