import MyFirstBlogPost from "./my-first-blog-post";

export const posts = [
    {
        slug: "my-first-blog-post",
        title: "my first blog post",
        published: "2026-12-28",
        description: "Why I’m writing about the experiments behind the interactions I build.",
        Content: MyFirstBlogPost,
    },
];

export function formatDate(date: string) {
    return new Date(date).toLocaleDateString("en-US", {
        dateStyle: "medium",
        timeZone: "UTC",
    });
}
