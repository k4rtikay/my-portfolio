import type { posts } from "@/content/blog";
import { authorName, profiles, siteUrl } from "@/lib/site";

const homepage = `${siteUrl}/`;
const author = {
    "@type": "Person",
    "@id": `${homepage}#person`,
    name: authorName,
    url: homepage,
};
const website = {
    "@type": "WebSite",
    "@id": `${homepage}#website`,
    name: authorName,
    url: homepage,
    inLanguage: "en",
    publisher: { "@id": author["@id"] },
};

export const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            ...author,
            description: "A final-year engineering student with a background in frontend development, exploring backend engineering, distributed systems and AI.",
            knowsAbout: ["Frontend Development", "Backend Engineering"],
            sameAs: [profiles.github, profiles.twitter],
        },
        website,
    ],
};

export function articleSchema(post: (typeof posts)[number]) {
    const url = `${siteUrl}/blog/${post.slug}`;
    return {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        url,
        datePublished: post.published,
        inLanguage: "en",
        image: `${url}/social.png`,
        author,
        publisher: website.publisher,
        isPartOf: { "@id": website["@id"] },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
    };
}
