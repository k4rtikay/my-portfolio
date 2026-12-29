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
