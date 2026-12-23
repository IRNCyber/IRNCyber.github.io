"use client";

import { useEffect, useState } from "react";

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={`page-loader${visible ? " is-visible" : ""}`} aria-hidden="true">
      <span className="page-loader-mark">IRN<span>.</span></span>
      <span className="page-loader-track"><i /></span>
    </div>
  );
}
