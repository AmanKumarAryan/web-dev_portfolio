"use client";

import { motion } from "motion/react";

type CatMascotProps = {
  variant?: "sit" | "peek" | "sleep";
  className?: string;
};

const INK = "#2a2621";

export function CatMascot({ variant = "sit", className = "" }: CatMascotProps) {
  const isSleeping = variant === "sleep";

  return (
    <motion.div
      className={`relative inline-block ${className}`}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      aria-hidden="true"
    >
      <motion.svg
        viewBox="0 0 180 150"
        className="h-auto w-full"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* tail, brushed ink */}
        <motion.path
          d="M138 96 C170 92 172 52 148 44 C166 60 156 82 136 84"
          fill="none"
          stroke={INK}
          strokeWidth="9"
          strokeLinecap="round"
          animate={{ rotate: [0, 6, -4, 0] }}
          style={{ transformOrigin: "134px 86px" }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* ears */}
        <path d="M60 52 L64 30 L80 50 Z" fill={INK} />
        <path d="M100 50 L116 32 L110 54 Z" fill={INK} />
        {/* body + head silhouette */}
        <path
          d="M48 74 C48 40 116 40 118 76 C124 128 42 130 48 74 Z"
          fill={INK}
        />
        {/* blush of blossom */}
        <circle cx="62" cy="82" r="6" fill="#d98aa3" opacity="0.5" />
        <circle cx="104" cy="82" r="6" fill="#d98aa3" opacity="0.5" />
        {/* eyes */}
        {isSleeping ? (
          <>
            <path d="M60 74 C64 78 70 78 74 74" fill="none" stroke="#f7f0e2" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M92 74 C96 78 102 78 106 74" fill="none" stroke="#f7f0e2" strokeWidth="2.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="67" cy="73" r="3.4" fill="#f7f0e2" />
            <circle cx="99" cy="73" r="3.4" fill="#f7f0e2" />
          </>
        )}
        {/* nose */}
        <path d="M80 80 L83 83 L86 80" fill="none" stroke="#d98aa3" strokeWidth="2.5" strokeLinecap="round" />
        {/* shadow */}
        <ellipse cx="83" cy="122" rx="42" ry="10" fill="rgba(42,38,33,0.12)" />
        {isSleeping && (
          <motion.g
            animate={{ opacity: [0, 1, 0], y: [-2, -16, -30] }}
            transition={{ duration: 2.6, repeat: Infinity }}
          >
            <text x="122" y="40" fill="#b5647e" fontSize="16" fontWeight="700" className="font-display">z</text>
            <text x="138" y="24" fill="#b5647e" fontSize="12" fontWeight="700" className="font-display">z</text>
          </motion.g>
        )}
      </motion.svg>
    </motion.div>
  );
}
