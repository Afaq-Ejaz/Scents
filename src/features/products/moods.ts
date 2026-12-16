import type { Mood } from "./types";

interface MoodInfo {
  id: Mood;
  label: string;
  line: string;
  /** Background glow while this mood is picked */
  glow: string;
}

export const moods: MoodInfo[] = [
  {
    id: "confident",
    label: "Confident",
    line: "Walk in like the room was waiting.",
    glow: "#8a4a17",
  },
  {
    id: "romantic",
    label: "Romantic",
    line: "Stay close enough to be noticed.",
    glow: "#8c2f4c",
  },
  {
    id: "fresh",
    label: "Fresh",
    line: "Windows down, nowhere to be.",
    glow: "#1f6476",
  },
  {
    id: "cozy",
    label: "Cozy",
    line: "Big shawl, warm cup, no plans.",
    glow: "#7d5122",
  },
  {
    id: "mysterious",
    label: "Mysterious",
    line: "Let them wonder what it is.",
    glow: "#4b2a68",
  },
];
