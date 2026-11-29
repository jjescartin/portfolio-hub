// Tech registry: which logo (if any) and default category each tech name gets in a TechPill.
// Keys are lowercase names exactly as written in experience.ts / projects.ts.
// No icon = the pill shows a category dot instead (concepts, or brands Simple Icons doesn't carry,
// e.g. Java, Playwright). Adding a tech is a one-line edit here; unknown names get a neutral dot.
import {
  siAmazons3, siAndroid, siAndroidstudio, siAnthropic, siBootstrap, siCircleci, siClaude, siClickup,
  siCloudflare, siCodeigniter, siCss3, siDbeaver, siDeno, siDocker, siExpo, siFirebase, siGit, siHtml5,
  siInertia, siJavascript, siJest, siJquery, siJsonwebtokens, siKotlin, siLaravel, siMysql, siNginx,
  siNodedotjs, siNpm, siOpenai, siPhp, siPnpm, siPostgresql, siPostman, siRadixui, siReact,
  siReacthookform, siReactrouter, siRedis, siSentry, siSqlite, siSupabase, siTailwindcss,
  siTestinglibrary, siTwilio, siTypescript, siVite, siVitest, siVmware, siVuedotjs, siXampp,
  type SimpleIcon,
} from "simple-icons";
import type { Category } from "./experience";

export type TechEntry = { icon?: SimpleIcon; category?: Category };

const TECH: Record<string, TechEntry> = {
  // AI
  "claude code": { icon: siClaude, category: "ai" },
  "openspec": { category: "ai" },
  "anthropic claude api": { icon: siAnthropic, category: "ai" },
  "multi-agent workflows": { category: "ai" },

  // Mobile
  "react native": { icon: siReact, category: "mobile" },
  "expo": { icon: siExpo, category: "mobile" },
  "expo router": { icon: siExpo, category: "mobile" },
  "nativewind": { category: "mobile" },
  "reanimated": { category: "mobile" },
  "skia": { category: "mobile" },
  "eas build / update": { icon: siExpo, category: "mobile" }, // EAS is Expo's build service
  "zustand": { category: "mobile" },
  "react hook form + zod": { icon: siReacthookform, category: "mobile" },
  "kotlin": { icon: siKotlin, category: "mobile" },
  "android sdk": { icon: siAndroid, category: "mobile" },
  "room database": { category: "mobile" },

  // Backend
  "supabase": { icon: siSupabase, category: "backend" },
  "postgresql": { icon: siPostgresql, category: "backend" },
  "deno": { icon: siDeno, category: "backend" },
  "deno edge functions": { icon: siDeno, category: "backend" },
  "node.js": { icon: siNodedotjs, category: "backend" },
  "pg_cron": { category: "backend" },
  "postgis": { category: "backend" },
  "pgvector": { category: "backend" },
  "supabase realtime": { icon: siSupabase, category: "backend" },
  "cloudflare r2": { icon: siCloudflare, category: "backend" },
  "aws s3": { icon: siAmazons3, category: "backend" },
  "firebase cloud messaging": { icon: siFirebase, category: "backend" },
  "twilio": { icon: siTwilio, category: "backend" },
  "apple app store / google play apis": { category: "backend" }, // two brands: no single logo
  "php": { icon: siPhp, category: "backend" },
  "laravel": { icon: siLaravel, category: "backend" },
  "restful api": { category: "backend" },
  "mysql": { icon: siMysql, category: "backend" },
  "sqlite": { icon: siSqlite, category: "backend" },
  "sql": { category: "backend" },
  "service layer": { category: "backend" },
  "laravel query builder": { icon: siLaravel, category: "backend" },
  "eloquent orm": { icon: siLaravel, category: "backend" }, // Laravel's ORM
  "payment api integration": { category: "backend" },
  "third-party api integration": { category: "backend" },
  "websocket": { category: "backend" },
  "cte": { category: "backend" },
  "cqrs": { category: "backend" },
  "codeigniter": { icon: siCodeigniter, category: "backend" },
  "codeigniter query builder": { icon: siCodeigniter, category: "backend" },
  "redis": { icon: siRedis, category: "backend" },
  "java": { category: "backend" }, // Simple Icons dropped the Java logo (trademark)
  "mvc architecture": { category: "backend" },

  // Frontend
  "react": { icon: siReact, category: "frontend" },
  "typescript": { icon: siTypescript, category: "frontend" },
  "vite": { icon: siVite, category: "frontend" },
  "react router": { icon: siReactrouter, category: "frontend" },
  "tailwind css": { icon: siTailwindcss, category: "frontend" },
  "radix ui": { icon: siRadixui, category: "frontend" },
  "tanstack table": { category: "frontend" },
  "javascript": { icon: siJavascript, category: "frontend" },
  "laravel blade": { icon: siLaravel, category: "frontend" },
  "html": { icon: siHtml5, category: "frontend" },
  "css": { icon: siCss3, category: "frontend" },
  "jquery": { icon: siJquery, category: "frontend" },
  "bootstrap": { icon: siBootstrap, category: "frontend" },
  "multi-step form development": { category: "frontend" },
  "vue.js": { icon: siVuedotjs, category: "frontend" },
  "php view": { icon: siPhp, category: "frontend" },
  "inertia.js": { icon: siInertia, category: "frontend" },

  // Security
  "supabase auth": { icon: siSupabase, category: "security" },
  "jwt": { icon: siJsonwebtokens, category: "security" },
  "row-level security": { category: "security" },
  "mfa (totp)": { category: "security" },
  "apple / google sign-in": { category: "security" }, // two brands: no single logo
  "rate limiting": { category: "security" },

  // Testing
  "pgtap": { category: "testing" },
  "maestro": { category: "testing" },
  "jest": { icon: siJest, category: "testing" },
  "vitest": { icon: siVitest, category: "testing" },
  "testing library": { icon: siTestinglibrary, category: "testing" },
  "playwright": { category: "testing" }, // not in Simple Icons
  "deno test": { icon: siDeno, category: "testing" },
  "phpunit": { category: "testing" },

  // Tools
  "circleci": { icon: siCircleci, category: "tools" },
  "sentry": { icon: siSentry, category: "tools" },
  "docker": { icon: siDocker, category: "tools" },
  "wsl2": { category: "tools" },
  "pnpm": { icon: siPnpm, category: "tools" },
  "husky": { category: "tools" },
  "clickup": { icon: siClickup, category: "tools" },
  "git": { icon: siGit, category: "tools" },
  "code review": { category: "tools" },
  "mysql workbench": { icon: siMysql, category: "tools" },
  "chatgpt": { icon: siOpenai, category: "tools" },
  "claude (chat)": { icon: siClaude, category: "tools" },
  "postman": { icon: siPostman, category: "tools" },
  "npm": { icon: siNpm, category: "tools" },
  "dbeaver": { icon: siDbeaver, category: "tools" },
  "scrum / agile": { category: "tools" },
  "nginx": { icon: siNginx, category: "tools" },
  "vmware workstation": { icon: siVmware, category: "tools" },
  "xampp": { icon: siXampp, category: "tools" },
  "android studio": { icon: siAndroidstudio, category: "tools" },
};

// Other spellings used in the data, mapped to a TECH key
const ALIASES: Record<string, string> = {
  "react.js": "react",
  "rest apis": "restful api",
  "room": "room database",
};

/** Registry entry for a tech name; unknown names get an empty entry (neutral dot). */
export function lookup(name: string): TechEntry {
  const key = name.trim().toLowerCase();
  return TECH[ALIASES[key] ?? key] ?? {};
}

/** True when the registry knows the name (used by the dev-only coverage check). */
export function isKnown(name: string): boolean {
  const key = name.trim().toLowerCase();
  return (ALIASES[key] ?? key) in TECH;
}
