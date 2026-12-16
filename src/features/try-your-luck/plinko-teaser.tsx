"use client";

import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  BOARD,
  COLUMN_GAP,
  DISCOUNTS,
  ROWS,
  boxCenterX,
  createKeyframes,
  createMoves,
} from "./drop-path";

interface Drop {
  id: number;
  boxIndex: number;
  path: { x: number[]; y: number[] };
}

const pegs = Array.from({ length: ROWS }, (_, row) =>
  Array.from({ length: row + 1 }, (_, i) => ({
    x: BOARD.centerX + (i - row / 2) * COLUMN_GAP,
    y: BOARD.firstRowY + row * BOARD.rowGap,
  })),
).flat();

/** A taste of the real game. It never gives out a discount. */
export function PlinkoTeaser() {
  const [drop, setDrop] = useState<Drop | null>(null);
  const [landed, setLanded] = useState(false);

  function dropBall() {
    // Move on by 1 to 4 boxes, so the same box never comes up twice in a row
    const step = 1 + Math.floor(Math.random() * (DISCOUNTS.length - 1));
    const boxIndex = ((drop?.boxIndex ?? 0) + step) % DISCOUNTS.length;
    setLanded(false);
    setDrop({
      id: (drop?.id ?? 0) + 1,
      boxIndex,
      path: createKeyframes(createMoves(boxIndex)),
    });
  }

  const litBox = landed ? drop?.boxIndex : undefined;

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        onViewportEnter={dropBall}
        viewport={{ once: true, amount: 0.6 }}
        className="flex flex-col items-center gap-6"
      >
        <svg
          viewBox={`0 0 ${BOARD.width} ${BOARD.height}`}
          aria-hidden="true"
          className="w-full max-w-md"
        >
          {pegs.map(({ x, y }) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r="4"
              className="fill-foreground/70"
            />
          ))}

          {DISCOUNTS.map((percent, i) => (
            <g key={percent}>
              <rect
                x={boxCenterX(i) - 24}
                y={BOARD.height - 46}
                width="48"
                height="44"
                rx="6"
                className={
                  i === litBox
                    ? "fill-primary transition-colors"
                    : "fill-secondary transition-colors"
                }
              />
              <text
                x={boxCenterX(i)}
                y={BOARD.height - 18}
                textAnchor="middle"
                fontSize="16"
                className={i === litBox ? "fill-primary-foreground" : "fill-foreground"}
              >
                {percent}%
              </text>
            </g>
          ))}

          {drop && !landed && (
            // A new key makes a fresh ball, which restarts the animation from the top
            <motion.g
              key={drop.id}
              initial={{ x: drop.path.x[0], y: drop.path.y[0] }}
              animate={drop.path}
              transition={{ duration: 2.4, ease: "easeInOut" }}
              onAnimationComplete={() => setLanded(true)}
            >
              <circle r="9" className="fill-primary" />
              <circle cx="-3" cy="-3" r="2.5" fill="#fff" fillOpacity="0.7" />
            </motion.g>
          )}
        </svg>
        <Button variant="outline" onClick={dropBall} disabled={drop !== null && !landed}>
          Drop a practice ball
        </Button>
      </motion.div>
    </MotionConfig>
  );
}
