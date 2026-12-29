import Link from "next/link";
import { formatDate, posts } from "@/content/blog";
import { SeeMore } from "./see-more";
import { SharedTitle } from "./shared-title";

export function PostList({ entries, showDescriptions = false }: { entries: typeof posts; showDescriptions?: boolean }) {
    return (
        <ul className="divide-y divide-border">
            {entries.map(post => (
                <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className="flex min-h-11 items-baseline justify-between gap-4 py-3 text-sm font-medium transition-colors hover:text-primary-text focus-visible:text-primary-text">
                        <SharedTitle name={`post-${post.slug}`}>{post.title}</SharedTitle>
                        <time dateTime={post.published} className="shrink-0 font-mono text-xs font-normal tracking-tight text-muted-foreground">
                            {formatDate(post.published)}
                        </time>
                    </Link>
                    {showDescriptions && (
                        <p className="pb-4 text-sm leading-relaxed text-pretty text-muted-foreground">
                            {post.description}
                        </p>
                    )}
                </li>
            ))}
        </ul>
    );
}

export function Writing() {
    return (
        <section aria-labelledby="writing">
            <h2 id="writing" className="mb-1 text-lg font-semibold tracking-tight">
                <SharedTitle name="writing">Writing</SharedTitle>
            </h2>
            <PostList entries={posts.slice(0, 3)} />
            <div className="flex justify-end">
                <SeeMore />
            </div>
        </section>
    );
}
