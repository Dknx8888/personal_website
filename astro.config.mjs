// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
    site: "https://nickv.dev",

    vite: {
        plugins: [tailwindcss()],
        server: {
            allowedHosts: [
                "nixminisu",
                "nix1n2u"
            ],
        },
    },
});