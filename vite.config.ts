import { defineConfig, loadEnv } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// Plain Vite config for TanStack Start, built for Cloudflare Workers with Nitro.
// Deploys run from GitHub Actions (.github/workflows/deploy.yml) with wrangler.
export default defineConfig(({ command, mode }) => {
  // Inline VITE_* values from .env at build time so the client bundle has them.
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const define = Object.fromEntries(
    Object.entries(env).map(([key, value]) => [`import.meta.env.${key}`, JSON.stringify(value)]),
  );

  return {
    define,
    server: { port: 8080, host: "127.0.0.1" },
    resolve: {
      dedupe: ["react", "react-dom", "react/jsx-runtime", "@tanstack/react-router", "@tanstack/react-start", "@tanstack/react-query"],
    },
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        // src/server.ts wraps the Start server entry so SSR crashes render a friendly page.
        server: { entry: "server" },
        importProtection: {
          behavior: "error",
          client: { files: ["**/server/**"], specifiers: ["server-only"] },
        },
      }),
      // Nitro only runs on build; dev uses Vite's own server.
      command === "build" &&
        nitro({
          preset: "cloudflare-module",
          output: { dir: "dist", serverDir: "dist/server", publicDir: "dist/client" },
          cloudflare: { nodeCompat: true, deployConfig: true },
        }),
      viteReact(),
    ].filter(Boolean),
  };
});
