"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState<"default" | "hover" | "drag">("default");
  const [cursorText, setCursorText] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 350, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const hoverEl = target.closest("[data-cursor]");
      if (hoverEl) {
        const type = hoverEl.getAttribute("data-cursor") as "default" | "hover" | "drag";
        const text = hoverEl.getAttribute("data-cursor-text") || "";
        setCursorType(type || "hover");
        setCursorText(text);
      } else {
        const interactiveEl = target.closest("a, button, [role='button']");
        if (interactiveEl) {
          setCursorType("hover");
          setCursorText("");
        } else {
          setCursorType("default");
          setCursorText("");
        }
      }
    };

    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY, isVisible]);

  const variants = {
    default: {
      width: 12,
      height: 12,
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      mixBlendMode: "difference" as const,
    },
    hover: {
      width: 64,
      height: 64,
      backgroundColor: "rgba(139, 92, 246, 0.2)",
      border: "1px solid rgba(139, 92, 246, 0.6)",
      mixBlendMode: "normal" as const,
    },
    drag: {
      width: 80,
      height: 80,
      backgroundColor: "rgba(6, 182, 212, 0.25)",
      border: "1px solid rgba(6, 182, 212, 0.6)",
      mixBlendMode: "normal" as const,
    }
  };

  if (!isVisible) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-50 hidden md:flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[10px] font-bold tracking-widest text-white uppercase backdrop-blur-[2px]"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
      }}
      animate={cursorType}
      variants={variants}
      transition={{ type: "spring", stiffness: 450, damping: 25, mass: 0.2 }}
    >
      <AnimatePresence>
        {cursorType !== "default" && cursorText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="text-center select-none text-zinc-100 px-2 drop-shadow-md text-xs font-semibold"
          >
            {cursorText}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
