import { notFound } from "next/navigation";
import { Header } from "@/components/website/header";
import { formatDate, posts } from "@/content/blog";

export function generateStaticParams() {
    return posts.map(({ slug }) => ({ slug }));
}

function getPost(slug: string) {
    return posts.find(post => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
    const post = getPost((await params).slug);
    return { title: `${post.title} | Kartikeya`, description: post.description };
}

export default async function Article({ params }: PageProps<"/blog/[slug]">) {
    const { title, published, Content } = getPost((await params).slug);
    return (
        <>
            <Header back={{ href: "/blog", label: "Writing" }} />
            <article>
                <h1 className="mb-2 text-3xl font-semibold tracking-tight text-pretty">{title}</h1>
                <time dateTime={published} className="text-sm text-muted-foreground tabular-nums">
                    {formatDate(published)}
                </time>
                <div className="mt-8 space-y-5 text-base leading-7 text-pretty">
                    <Content />
                </div>
            </article>
        </>
    );
}
