"use client";

import { useEffect, useState } from "react";
import { ISO_WIDGET_SIZES } from "./constants";

function sizeForWidth(width: number): number {
  if (width >= 1024) return ISO_WIDGET_SIZES.desktop;
  if (width >= 640) return ISO_WIDGET_SIZES.tablet;
  return ISO_WIDGET_SIZES.mobile;
}

export function useWidgetSize(): number {
  const [size, setSize] = useState<number>(ISO_WIDGET_SIZES.mobile);

  useEffect(() => {
    const update = () => setSize(sizeForWidth(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return size;
}
