import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { configDefaults, defineConfig } from "vitest/config";

// A configuração do app carrega TanStack Start/Nitro. Os testes unitários
// precisam apenas da transformação React, dos aliases e de um DOM realista.
// A suíte e2e permanece no Playwright e continua obrigatória no CI.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "react-router-dom": fileURLToPath(new URL("./src/lib/router-compat.tsx", import.meta.url)),
      "react-helmet": fileURLToPath(new URL("./src/lib/helmet-compat.tsx", import.meta.url)),
    },
  },
  define: {
    __APP_VERSION__: JSON.stringify("test"),
    __APP_BUILD_TIME__: JSON.stringify("test"),
  },
  test: {
    environment: "jsdom",
    environmentOptions: {
      jsdom: { url: "http://localhost:3000/" },
    },
    exclude: [...configDefaults.exclude, "e2e/**"],
    setupFiles: ["./src/test/setup.ts"],
    testTimeout: 15_000,
  },
});
