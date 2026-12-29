import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dev and preview servers listen on localhost only, with Vite's host check on.
// To reach them through a proxied or remote preview host, opt in with
// `pnpm dev:remote` / `pnpm preview:remote` (`--mode remote`), which binds all
// interfaces and accepts any Host header.
export default defineConfig(({ mode }) => {
  const network = mode === "remote" ? { host: "0.0.0.0", allowedHosts: true as const } : { host: "localhost" };
  return {
    plugins: [react()],
    server: { ...network, port: 5173, strictPort: true },
    preview: { ...network, port: 4173, strictPort: true },
  };
});
