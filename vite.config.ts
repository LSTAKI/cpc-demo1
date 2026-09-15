import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    resolve: {
      tsconfigPaths: true,
    },
    server: {
      host: true, // Listens on 0.0.0.0 for external port-forwarding
      port: 8081, // Preferred port 8081
      strictPort: false // Automatically fallback to next available port if busy
    }
  }
});
