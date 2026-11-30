"use client";

import { useEffect } from "react";

import { noLoader } from "@/lib/loaderGate";

/* Mounted on every page that has no loader: tells the nav and the grid
   lines the page is already open (see lib/loaderGate.js). */
export default function PageReady() {
  useEffect(() => {
    noLoader();
  }, []);
  return null;
}
