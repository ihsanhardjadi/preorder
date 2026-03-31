import { serve, file } from "bun";
import { resolve } from "node:path";

const server = serve({
    async fetch(req) {
        const url = new URL(req.url);
        const pathname = url.pathname;

        // API routes
        if (pathname.startsWith("/api")) {
            if (pathname === "/api/hello") {
                return Response.json({ message: "Hello world" });
            }
            return new Response("API Not Found", { status: 404 });
        }

        // Serve static assets from dist folder
        if (pathname !== "/" && pathname !== "") {
            const assetPath = resolve(import.meta.dir, "..", "dist", pathname.slice(1));
            const assetFile = file(assetPath);

            if (await assetFile.exists()) {
                return new Response(assetFile);
            }
        }

        // SPA fallback - serve index.html from dist
        const indexPath = resolve(import.meta.dir, "..", "dist", "index.html");
        const indexFile = file(indexPath);

        return new Response(indexFile, {
            headers: { "Content-Type": "text/html" },
        });
    },
    port: 3000,
    development: true
});

console.log(`🚀 Server running at ${server.url}`);