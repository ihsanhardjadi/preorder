import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import path from "node:path";

export default defineConfig({
    base: "/",
    css: {
        postcss: "./postcss.config.js",
    },
    define: { global: "globalThis",  'process.env': {} },
    server: {
        port: 5173,
        proxy: {
            '/api': {
                target: 'http://localhost:3000',
                changeOrigin: true,
            },
        },
    },
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "src"),
        },
    },
    plugins: [
        react(),
        VitePWA({
            injectRegister: "auto",
            registerType: "autoUpdate",
            workbox: {
                globPatterns: ["**/*.{js,css,html,ico,png,svg}"],
            },
            devOptions: {
                enabled: true,
            },
            manifest: {
                name: "IHK Preorder Apps",
                short_name: "Preorder",
                start_url: "/customers",
                display: "standalone",
                background_color: "#ffffff",
                theme_color: "#4f46e5",
                icons: [
                    {
                        src: "/icons/preorder_main_transparent.png",
                        sizes: "192x192",
                        type: "image/png",
                    },
                    {
                        src: "/icons/preorder_main.png",
                        sizes: "512x512",
                        type: "image/png",
                    },
                ],
            },
        }),
    ],
    optimizeDeps: {
        include: ["pouchdb-browser"],
    },
    build: {
        commonjsOptions: {
            transformMixedEsModules: true,
        }
    }
});
