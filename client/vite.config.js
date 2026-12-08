import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import flowbiteReact from "flowbite-react/plugin/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] }),
    flowbiteReact()
  ],
  server: {
    //CLIENT SIDE PORT
    port: 3000,

    proxy: { 
      //SERVER SIDE PORT PROXY
      //Proxy API requests from Vite to Express
      //fetch("http://localhost:4000/api/auth/login") turns to fetch("/api/auth/login")
      '/api': {
        //not https. this is a testing server
        //location of the backend, express server
        target: "http://localhost:3001",
        //changes the http headers origin to the target server
        changeOrigin: true,
        //remove the secure
        //if true, verifies HTTP certificates
        secure: false,
      },
    },
  },
})
