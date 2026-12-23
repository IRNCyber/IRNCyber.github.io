"use client";

import { useEffect, useState } from "react";

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 250);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={`page-loader${visible ? " is-visible" : ""}`} aria-hidden="true">
      <div className="loader-emblem" aria-hidden="true"><span>RN</span><i /><b /></div>
      <span className="page-loader-mark">IRNCyber<span>.</span></span>
      <span className="page-loader-caption">Preparing your experience</span>
      <span className="page-loader-track"><i /></span>
    </div>
  );
}
