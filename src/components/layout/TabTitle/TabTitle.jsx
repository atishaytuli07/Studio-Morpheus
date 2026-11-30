"use client";

import { useEffect } from "react";

/* While the visitor is on another tab, ours asks after them; the page's
   real title comes back the moment they return. Only the live tab title
   changes: search engines and shared links read the page's own title. */
const AWAY = "👀 still there?";

export default function TabTitle() {
  useEffect(() => {
    let saved = null;
    const onChange = () => {
      if (document.hidden) {
        if (document.title !== AWAY) saved = document.title;
        document.title = AWAY;
      } else if (saved !== null) {
        document.title = saved;
        saved = null;
      }
    };
    document.addEventListener("visibilitychange", onChange);
    return () => {
      document.removeEventListener("visibilitychange", onChange);
      if (saved !== null) document.title = saved;
    };
  }, []);
  return null;
}
