"use client";

import { useSyncExternalStore } from "react";

/* One value from the address (?view=list, ?service=Branding), read from
   the browser itself.

   Not next/navigation's useSearchParams: on a page Next builds ahead of
   time, that hook needs a <Suspense> around the part that reads it, and on
   a page change inside the site the boundary first shows its empty
   fallback. The page transition then wipes in a page with a hole in it and
   the content pops in after. Read this way, the page arrives whole.

   While the page hydrates it reads null (what the server built), then the
   real value, with no mismatch. Back and forward update it. */
const subscribe = (onChange) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};

export function useQueryParam(name) {
  return useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get(name),
    () => null
  );
}
