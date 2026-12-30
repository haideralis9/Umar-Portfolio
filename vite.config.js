import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// `npm run build` -> dist/ (normal hosting)
// `SINGLE=1 npm run build` -> one self-contained dist/index.html
export default defineConfig({
  base: "./",
  plugins: [react(), tailwind(), process.env.SINGLE && viteSingleFile()],
});
