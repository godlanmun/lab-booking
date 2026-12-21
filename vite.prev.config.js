import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  resolve: { alias: [
    { find: /^\.\/AuthContext$/, replacement: "/tmp/claude-0/prev/mockAuth.jsx" },
    { find: /^\.\/evaluationApi$/, replacement: "/tmp/claude-0/prev/mockApi.js" },
  ]},
  build: { outDir: "/tmp/claude-0/prev/out", emptyOutDir: true, rollupOptions: { input: "prev.html" } },
});
