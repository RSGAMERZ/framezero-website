export type GradientKey =
  | "gold"
  | "blue"
  | "purple"
  | "pink"
  | "cyan"
  | "emerald"
  | "crimson"
  | "sunset"
  | "midnight";

export const GRADIENT_PRESETS: { key: GradientKey; label: string; css: string; glow: string }[] = [
  {
    key: "gold",
    label: "Gold",
    css: "linear-gradient(145deg, hsl(40 70% 16% / 0.95), hsl(20 60% 10% / 0.95))",
    glow: "0 0 24px hsl(45 90% 55% / 0.35)",
  },
  {
    key: "blue",
    label: "Royal Blue",
    css: "linear-gradient(145deg, hsl(220 75% 18% / 0.95), hsl(240 60% 10% / 0.95))",
    glow: "0 0 24px hsl(220 80% 55% / 0.35)",
  },
  {
    key: "purple",
    label: "Purple Haze",
    css: "linear-gradient(145deg, hsl(270 65% 18% / 0.95), hsl(290 55% 10% / 0.95))",
    glow: "0 0 24px hsl(280 80% 60% / 0.35)",
  },
  {
    key: "pink",
    label: "Magenta",
    css: "linear-gradient(145deg, hsl(320 60% 16% / 0.95), hsl(340 55% 10% / 0.95))",
    glow: "0 0 24px hsl(320 85% 60% / 0.35)",
  },
  {
    key: "cyan",
    label: "Cyan",
    css: "linear-gradient(145deg, hsl(190 70% 16% / 0.95), hsl(210 60% 10% / 0.95))",
    glow: "0 0 24px hsl(190 85% 55% / 0.35)",
  },
  {
    key: "emerald",
    label: "Emerald",
    css: "linear-gradient(145deg, hsl(155 60% 16% / 0.95), hsl(175 55% 10% / 0.95))",
    glow: "0 0 24px hsl(155 75% 50% / 0.35)",
  },
  {
    key: "crimson",
    label: "Crimson",
    css: "linear-gradient(145deg, hsl(0 65% 18% / 0.95), hsl(15 60% 10% / 0.95))",
    glow: "0 0 24px hsl(0 85% 55% / 0.35)",
  },
  {
    key: "sunset",
    label: "Sunset",
    css: "linear-gradient(145deg, hsl(15 75% 20% / 0.95), hsl(340 55% 12% / 0.95))",
    glow: "0 0 24px hsl(20 85% 55% / 0.35)",
  },
  {
    key: "midnight",
    label: "Midnight",
    css: "linear-gradient(145deg, hsl(230 40% 12% / 0.95), hsl(260 35% 6% / 0.95))",
    glow: "0 0 24px hsl(240 60% 50% / 0.3)",
  },
];

export const getGradient = (key?: string | null) =>
  GRADIENT_PRESETS.find((g) => g.key === key) ?? GRADIENT_PRESETS[0];
