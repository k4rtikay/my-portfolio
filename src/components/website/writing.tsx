import Link from "next/link";
import { formatDate, posts } from "@/content/blog";

export function PostList({ entries }: { entries: typeof posts }) {
    return (
        <ul className="divide-y divide-border">
            {entries.map(post => (
                <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className="flex min-h-11 items-baseline justify-between gap-4 py-3 text-sm font-medium transition-colors hover:text-primary-text focus-visible:text-primary-text">
                        <span className="text-pretty">{post.title}</span>
                        <time dateTime={post.published} className="shrink-0 text-xs font-normal text-muted-foreground tabular-nums">
                            {formatDate(post.published)}
                        </time>
                    </Link>
                </li>
            ))}
        </ul>
    );
}

export function Writing() {
    return (
        <section aria-labelledby="writing">
            <div className="mb-1 flex items-center justify-between">
                <h2 id="writing" className="text-lg font-semibold tracking-tight">Writing</h2>
                {posts.length > 3 && (
                    <Link href="/blog" className="text-sm text-primary-text">View all →</Link>
                )}
            </div>
            <PostList entries={posts.slice(0, 3)} />
        </section>
    );
}
