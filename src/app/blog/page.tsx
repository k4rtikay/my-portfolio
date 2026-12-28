import { Header } from "@/components/website/header";
import { PortfolioLink } from "@/components/website/portfolio-link";
import { PostList } from "@/components/website/writing";
import { SharedTitle } from "@/components/website/shared-title";
import { posts } from "@/content/blog";

export const metadata = {
    title: "Writing | Kartikeya",
    description: "Notes on frontend development and interaction design by Kartikeya.",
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
