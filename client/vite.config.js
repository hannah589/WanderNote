import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import flowbiteReact from "flowbite-react/plugin/vite";

// Vite configuration
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] }),
    flowbiteReact()
  ],
  server: {
    // CLIENT: Port used by the client-side development server
    port: 3000,

    proxy: { 
      // SERVER: Proxy API requests from Vite to Express BACKEND
      // E.g. fetch("http://localhost:4000/api/auth/login") 
      // can be rewritten as fetch("/api/auth/login")
      '/api': {
        // Backend Express server address
        target: "http://localhost:4000",
        // Changes the request's Origin header to match the target server
        changeOrigin: true,
        // Disables SSL certificate verification (only relevant for HTTPS)
        // Set to false because the local development server uses HTTP
        secure: false,
      },
    },
  },
})
