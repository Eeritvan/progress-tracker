import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"
import solid from "@solidjs/vite-plugin"
import tailwindcss from "@tailwindcss/vite"

const srcDir = fileURLToPath(new URL("./src", import.meta.url))

export default defineConfig({
  plugins: [
    solid(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": srcDir,
    },
  },
})
