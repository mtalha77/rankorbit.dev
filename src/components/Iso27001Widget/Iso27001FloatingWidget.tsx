"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Iso27001Badge } from "./Iso27001Badge";
import { RotatingCertifiedRing } from "./RotatingCertifiedRing";
import { useIsPastHero } from "./useIsPastHero";
import { useWidgetSize } from "./useWidgetSize";

export function Iso27001FloatingWidget() {
  const isPastHero = useIsPastHero();
  const widgetSize = useWidgetSize();

  return (
    <AnimatePresence>
      {isPastHero && (
        <motion.div
          key="iso-27001-widget"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="pointer-events-none fixed bottom-[5.5rem] left-4 z-40 sm:bottom-8 sm:left-6"
        >
          <div
            className="relative overflow-hidden rounded-full border border-white/10 bg-black/20 shadow-lg backdrop-blur-sm before:pointer-events-none before:absolute before:inset-0 before:z-0 before:rounded-full before:bg-gradient-to-br before:from-[#4c29cf]/25 before:to-[#298c74]/25"
            style={{ width: widgetSize, height: widgetSize }}
          >
            <RotatingCertifiedRing size={widgetSize} />
            <Iso27001Badge widgetSize={widgetSize} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
