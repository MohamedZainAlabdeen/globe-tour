import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

/** Resets scroll on page changes and scrolls to #hash targets, even when repeated. */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [pathname, hash, key]);

  return null;
}
