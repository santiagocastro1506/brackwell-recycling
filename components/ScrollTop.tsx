"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/* Every new page opens at the top. The router only scrolls when the top of
   the new page is out of view, so with a sticky header the result depended on
   how far down the previous page had been scrolled. Back and forward are left
   alone so the browser can restore the earlier position. */
export default function ScrollTop() {
  const pathname = usePathname();
  const viaHistory = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    const mark = () => {
      viaHistory.current = true;
    };
    window.addEventListener("popstate", mark);
    return () => window.removeEventListener("popstate", mark);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (viaHistory.current) {
      viaHistory.current = false;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
