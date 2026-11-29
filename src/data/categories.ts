// Skill category labels and colors, shared by the Experience tabs and the tech pills.
import type { Category } from "./experience";

export const CATEGORY_LABEL: Record<Category, string> = {
  backend: "Backend",
  frontend: "Frontend",
  mobile: "Mobile",
  ai: "AI-Native",
  security: "Security",
  testing: "Testing",
  tools: "Tools",
};

// Full class names, so Tailwind can see them. Active fills pass 4.5:1 with white text.
export const CATEGORY_TAB_ACTIVE: Record<Category, string> = {
  backend: "border-violet-600 bg-violet-600",
  frontend: "border-rose-600 bg-rose-600",
  mobile: "border-cyan-700 bg-cyan-700",
  ai: "border-teal-700 bg-teal-700",
  security: "border-lime-700 bg-lime-700",
  testing: "border-indigo-600 bg-indigo-600",
  tools: "border-amber-700 bg-amber-700",
};

// Same colors as CATEGORY_DOT, as hex for inline styles (the highlighted pill's glow and border)
export const CATEGORY_HEX: Record<Category, string> = {
  backend: "#8b5cf6", // violet-500
  frontend: "#f43f5e", // rose-500
  mobile: "#0891b2", // cyan-600
  ai: "#0d9488", // teal-600
  security: "#65a30d", // lime-600
  testing: "#6366f1", // indigo-500
  tools: "#d97706", // amber-600
};

// Category dot (tabs, and pills without a logo)
export const CATEGORY_DOT: Record<Category, string> = {
  backend: "bg-violet-500",
  frontend: "bg-rose-500",
  mobile: "bg-cyan-600",
  ai: "bg-teal-600",
  security: "bg-lime-600",
  testing: "bg-indigo-500",
  tools: "bg-amber-600",
};
