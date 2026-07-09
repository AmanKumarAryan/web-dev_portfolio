"use client";

import { motion } from "motion/react";

const blossoms = [
  [86, 74], [106, 56], [128, 76], [63, 58], [44, 82], [102, 104], [136, 108], [57, 116], [82, 134], [120, 40], [40, 54],
];

export function BloomTree() {
  return (
    <motion.svg
      viewBox="0 0 180 180"
      className="h-auto w-full max-w-sm"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-120px" }}
      aria-hidden="true"
    >
      {/* trunk */}
      <motion.path
        d="M91 162 C90 134 92 108 92 78 C91 58 82 45 66 32"
        fill="none"
        stroke="#2a2621"
        strokeWidth="7"
        strokeLinecap="round"
        variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1 } }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
      />
      {/* branches */}
      <motion.path
        d="M92 94 C110 82 126 64 138 42 M92 112 C66 101 47 88 34 66 M93 126 C116 128 136 138 150 152"
        fill="none"
        stroke="#2a2621"
        strokeWidth="5"
        strokeLinecap="round"
        variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1 } }}
        transition={{ duration: 1.15, delay: 0.35, ease: "easeInOut" }}
      />
      {/* blossoms */}
      {blossoms.map(([cx, cy], index) => (
        <motion.g
          key={`${cx}-${cy}`}
          variants={{
            hidden: { opacity: 0, scale: 0 },
            show: { opacity: 1, scale: 1 },
          }}
          transition={{ delay: 0.9 + index * 0.07, type: "spring", stiffness: 220, damping: 13 }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        >
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={a}
              cx={cx}
              cy={cy - 5}
              rx="2.6"
              ry="5"
              fill={index % 2 ? "#e8a7bb" : "#f4c6d3"}
              transform={`rotate(${a} ${cx} ${cy})`}
            />
          ))}
          <circle cx={cx} cy={cy} r="1.8" fill="#e7c98f" />
        </motion.g>
      ))}
      {/* drifting petals */}
      {[38, 70, 128, 150].map((x, index) => (
        <motion.ellipse
          key={x}
          cx={x}
          cy={44 + index * 18}
          rx="2.4"
          ry="4"
          fill="#e8a7bb"
          animate={{ y: [0, 14, 0], opacity: [0.25, 0.9, 0.25], rotate: [0, 40, 0] }}
          transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </motion.svg>
  );
}
