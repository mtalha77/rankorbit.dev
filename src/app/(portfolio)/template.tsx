"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

/**
 * True once any page has mounted in this browser tab. The first page of a
 * visit is server-rendered and must be visible in the HTML itself; if it
 * started at opacity 0, nothing would show until the scripts had loaded and
 * run, which takes seconds on a slow phone.
 */
let hasMountedOnce = false;

/**
 * Soft page enter under the persistent nav (opacity only — no transform,
 * so fixed widgets outside stay correct). Runs on in-site navigation, not on
 * the first page load.
 */
export default function PortfolioTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  const fadeIn = hasMountedOnce;

  useEffect(() => {
    hasMountedOnce = true;
  }, []);

  return (
    <motion.div
      initial={fadeIn ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
