// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import { unified } from "@astrojs/markdown-remark";

import tailwindcss from "@tailwindcss/vite";

import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeExternalLinks from "rehype-external-links";

import mdx from "@astrojs/mdx";
import { SITE_URL } from "./src/consts";

export default defineConfig({
    site: SITE_URL,
    prefetch: {
        prefetchAll: true,
        defaultStrategy: "hover",
    },
    fonts: [
        {
            provider: fontProviders.google(),
            name: "Geist Mono",
            cssVariable: "--font-geist-mono",
        },
    ],

    markdown: {
        processor: unified({
            rehypePlugins: [
                rehypeSlug,
                [
                    rehypeAutolinkHeadings,
                    {
                        behavior: "wrap",
                        properties: {
                            className: ["anchor"],
                        },
                    },
                ],
                [
                    rehypeExternalLinks,
                    { target: "_blank", rel: ["noopener", "noreferrer"] },
                ],
            ],
        }),
        syntaxHighlight: "shiki",
        shikiConfig: { theme: "gruvbox-dark-hard" },
    },

    vite: {
        plugins: [tailwindcss()],
    },

    integrations: [mdx()],
});
