import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware((context, next) => {
    const path = context.url.pathname;
    if (import.meta.env.PROD && (path === "/_emdash" || path.startsWith("/_emdash/"))) {
        return new Response("Not found", { status: 404 });
    }
    return next();
});
