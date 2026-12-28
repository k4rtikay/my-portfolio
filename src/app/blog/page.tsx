import { Header } from "@/components/website/header";
import { PostList } from "@/components/website/writing";
import { posts } from "@/content/blog";

export const metadata = {
    title: "Writing | Kartikeya",
    description: "Notes on frontend development and interaction design by Kartikeya.",
};

export default function Blog() {
    return (
        <>
            <Header back={{ href: "/#writing", label: "Portfolio" }} />
            <h1 className="mb-4 text-3xl font-semibold tracking-tight">Writing</h1>
            <PostList entries={posts} />
        </>
    );
}
