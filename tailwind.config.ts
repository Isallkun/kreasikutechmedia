import type { Config } from "tailwindcss";

// Tailwind v4 uses the CSS-first API. The config can be minimal; we only need to
// point to source files under `src/` so class names are discovered for JIT.
const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
};

export default config;
