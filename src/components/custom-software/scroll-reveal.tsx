"use client";

import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from "framer-motion";
import {
  createContext,
  useContext,
  type ReactNode,
  type RefObject,
} from "react";
import { easeOutExpo } from "@/lib/design/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  once?: boolean;
  amount?: number | "some" | "all";
  blur?: boolean;
} & Omit<HTMLMotionProps<"div">, "children" | "initial" | "animate" | "whileInView">;

const ScrollRootContext = createContext<{
  rootRef: RefObject<Element | null>;
  ready: boolean;
} | null>(null);

export function LandingScrollRootProvider({
  rootRef,
  ready,
  children,
}: {
  rootRef: RefObject<Element | null>;
  ready: boolean;
  children: ReactNode;
}) {
  return (
    <ScrollRootContext.Provider value={{ rootRef, ready }}>
      {children}
    </ScrollRootContext.Provider>
  );
}

function useScrollRoot() {
  return useContext(ScrollRootContext);
}

const ease = easeOutExpo;

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 28,
  x = 0,
  scale = 1,
  once = true,
  amount = 0.2,
  blur = true,
  ...rest
}: RevealProps) {
  const reduce = useReducedMotion();
  const scrollRoot = useScrollRoot();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  if (!scrollRoot?.ready) {
    return <div className={className} style={{ opacity: 0 }}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y,
        x,
        scale: scale === 1 ? 1 : scale,
        ...(blur ? { filter: "blur(8px)" } : null),
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        ...(blur ? { filter: "blur(0px)" } : null),
      }}
      viewport={{
        root: scrollRoot.rootRef,
        once,
        amount,
        margin: "0px 0px -8% 0px",
      }}
      transition={{ duration: 0.85, ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function ScrollRevealStagger({
  children,
  className,
  stagger = 0.1,
  delay = 0,
  once = true,
  amount = 0.12,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  once?: boolean;
  amount?: number | "some" | "all";
}) {
  const reduce = useReducedMotion();
  const scrollRoot = useScrollRoot();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  if (!scrollRoot?.ready) {
    return <div className={className} style={{ opacity: 0 }}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{
        root: scrollRoot.rootRef,
        once,
        amount,
        margin: "0px 0px -8% 0px",
      }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function ScrollRevealItem({
  children,
  className,
  y = 32,
  scale = 0.97,
  blur = true,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  scale?: number;
  blur?: boolean;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: {
          opacity: 0,
          y,
          scale,
          ...(blur ? { filter: "blur(8px)" } : null),
        },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          ...(blur ? { filter: "blur(0px)" } : null),
          transition: { duration: 0.8, ease },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
