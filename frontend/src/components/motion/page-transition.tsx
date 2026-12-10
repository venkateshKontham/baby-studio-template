"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/*
 * Route transition used by app/(site)/template.tsx (templates remount on navigation).
 * The very first page load is not animated, so the server-rendered HTML is
 * visible immediately (good for LCP and for visitors without JavaScript).
 */
const navigation = { started: false };

export function PageTransition({ children }: { children: React.ReactNode }) {
  const [animate] = useState(() => navigation.started);

  useEffect(() => {
    navigation.started = true;
  }, []);

  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
