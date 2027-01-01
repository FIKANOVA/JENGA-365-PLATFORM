export function getLumaEmbedUrl(markup?: string | null) {
    const src = markup?.match(/<iframe\b[^<>]*?\s+src\s*=\s*(["'])([^"']+)\1/i)?.[2];
    if (!src) return null;

    try {
        const url = new URL(src.replaceAll("&amp;", "&"));
        if (
            url.protocol === "https:" &&
            ["luma.com", "lu.ma"].includes(url.host) &&
            !url.username && !url.password
        ) return url.href;
    } catch {
        return null;
    }
    return null;
}

export default function LumaEmbed({ src, title }: { src: string; title: string }) {
    return (
        <iframe
            src={src}
            title={title}
            className="h-[450px] w-full rounded-md border border-border"
            loading="lazy"
            allow="fullscreen; payment"
            allowFullScreen
        />
    );
}
