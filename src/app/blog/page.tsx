import { Header } from "@/components/website/header";
import { PortfolioLink } from "@/components/website/portfolio-link";
import { PostList } from "@/components/website/writing";
import { SharedTitle } from "@/components/website/shared-title";
import { posts } from "@/content/blog";

export const metadata = {
    title: "Writing",
    description: "Notes on software engineering, things I’m building, and what I’m learning along the way.",
    alternates: { canonical: "/blog" },
};

export default function Blog() {
    return (
        <>
            <Header>
                <PortfolioLink />
            </Header>
            <h1 className="mb-4 text-3xl font-semibold tracking-tight">
                <SharedTitle name="writing">Writing</SharedTitle>
            </h1>
            <PostList entries={posts} />
        </>
    );
}
