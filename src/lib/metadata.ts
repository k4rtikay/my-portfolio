import type { Metadata } from "next";
import { authorName, siteUrl, twitter } from "@/lib/site";

export const homeTitle = `${authorName} | Software Engineer`;
export const homeDescription =
    "I’m Kartikeya, a final-year engineering student with a background in frontend development, exploring backend engineering, distributed systems and AI.";

type PageInfo = {
    path: string;
    title: string;
    description: string;
    published?: string;
};

export function pageMetadata({ path, title, description, published }: PageInfo): Metadata {
    const url = new URL(path, siteUrl);
    const image = {
        url: new URL(`${path === "/" ? "" : path}/social.png`, siteUrl),
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `${title} in white lettering against a blue sky with pastel clouds`,
    };
    const social = { title, description, images: [image] };

    return {
        description,
        alternates: { canonical: path },
        openGraph: {
            ...social,
            url,
            siteName: authorName,
            locale: "en_US",
            ...(published
                ? { type: "article", publishedTime: published, authors: [siteUrl] }
                : { type: "website" }),
        },
        twitter: { ...social, card: "summary_large_image", creator: `@${twitter}` },
    };
}
