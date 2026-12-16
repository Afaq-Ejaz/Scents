export const DISCOUNTS = [5, 10, 15, 20, 25] as const;

// Board measurements, in SVG units
export const BOARD = { width: 300, height: 262, centerX: 150, firstRowY: 48, rowGap: 42 };
export const ROWS = 4;
export const COLUMN_GAP = 54;
const BALL_REST = 13; // how far the ball's centre sits above a peg it touches

export type Move = "left" | "right";

/**
 * Picks the ball's moves BEFORE it drops, so it always lands where we want.
 *
 * At each of the 4 pegs the ball goes left or right. Only the NUMBER of rights
 * decides the box: 0 rights is the first box, 4 rights is the last. So we take
 * exactly `boxIndex` rights, fill up with lefts, and shuffle the order to make
 * every drop look different.
 */
export function createMoves(boxIndex: number): Move[] {
  const moves = Array.from({ length: ROWS }, (_, i): Move =>
    i < boxIndex ? "right" : "left",
  );
  for (let i = moves.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [moves[i], moves[j]] = [moves[j], moves[i]];
  }
  return moves;
}

/** Turns the moves into points for the ball: touch a peg, hop up a little, fall on. */
export function createKeyframes(moves: Move[]): { x: number[]; y: number[] } {
  let x = BOARD.centerX;
  const xs = [x];
  const ys = [8];

  moves.forEach((move, row) => {
    const pegY = BOARD.firstRowY + row * BOARD.rowGap;
    const step = (move === "right" ? 1 : -1) * (COLUMN_GAP / 2);
    xs.push(x, x + step * 0.55);
    ys.push(pegY - BALL_REST, pegY - BALL_REST - 7);
    x += step;
  });

  xs.push(x);
  ys.push(BOARD.height - 26);
  return { x: xs, y: ys };
}

export function boxCenterX(boxIndex: number): number {
  return BOARD.centerX + (boxIndex - (DISCOUNTS.length - 1) / 2) * COLUMN_GAP;
}
