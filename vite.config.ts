import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    server: {
      host: true, // Listens on 0.0.0.0 for external port-forwarding
      port: 8081, // Use port 8081 to avoid conflicts with Apache on 8080
      strictPort: true // Keep it strict so it does not auto-increment
    }
  }
});
