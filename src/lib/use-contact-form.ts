"use client";

import { useEffect, useRef } from "react";

/** Records when the form appeared (on mount, or each time `visible` turns true); sent to the server as startedAt. */
export function useFormStartedAt(visible = true) {
  const startedAt = useRef(0);
  useEffect(() => {
    if (visible) startedAt.current = Date.now();
  }, [visible]);
  return startedAt;
}
