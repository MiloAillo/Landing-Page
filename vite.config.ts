import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from "path"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
        "@": path.resolve(__dirname, "./src"),
      },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return
          if (id.includes("@dimforge/rapier") || id.includes("@react-three/rapier")) return "rapier"
          if (id.includes("three") || id.includes("@react-three/fiber") || id.includes("@react-three/drei")) return "three"
          if (id.includes("/motion/") || id.includes("framer-motion")) return "motion"
          if (id.includes("@fortawesome")) return "fontawesome"
          if (id.includes("/react/") || id.includes("/react-dom/") || id.includes("/scheduler/")) return "react"
        },
      },
    },
  },
})
