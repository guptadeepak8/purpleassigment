"use client";

import { RefObject, useEffect, useRef } from "react";

interface UseDismissibleLayerOptions {
  open: boolean;
  containerRef: RefObject<HTMLElement | null>;
  onDismiss: () => void;
}

/**
 * Dismisses popovers and dropdown menus on Escape or outside pointer interaction.
 */
export function useDismissibleLayer({
  open,
  containerRef,
  onDismiss,
}: UseDismissibleLayerOptions) {
  const onDismissRef = useRef(onDismiss);

  useEffect(() => {
    onDismissRef.current = onDismiss;
  }, [onDismiss]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onDismissRef.current();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (
        containerRef.current &&
        target &&
        !containerRef.current.contains(target)
      ) {
        onDismissRef.current();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [open, containerRef]);
}
