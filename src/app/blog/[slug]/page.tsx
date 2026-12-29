import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { articleSchema } from "@/lib/structured-data";
import { Header } from "@/components/website/header";
import { SharedTitle } from "@/components/website/shared-title";
import { formatDate, posts } from "@/content/blog";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
    return posts.map(({ slug }) => ({ slug }));
}

function getPost(slug: string) {
    return posts.find(post => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
    const post = getPost((await params).slug);
    return {
        title: post.title,
        ...pageMetadata({ ...post, path: `/blog/${post.slug}` }),
    };
}

export default async function Article({ params }: PageProps<"/blog/[slug]">) {
    const post = getPost((await params).slug);
    const { slug, title, published, Content } = post;
    return (
        <>
            <JsonLd data={articleSchema(post)} />
            <Header back={{ href: "/blog", label: "Writing" }} />
            <article>
                <h1 className="mb-2 text-3xl font-semibold tracking-tight text-pretty">
                    <SharedTitle name={`post-${slug}`}>{title}</SharedTitle>
                </h1>
                <time dateTime={published} className="font-mono text-sm tracking-tight text-muted-foreground">
                    {formatDate(published)}
                </time>
                <div className="mt-8 space-y-5 text-base leading-7 text-pretty">
                    <Content />
                </div>
            </article>
            <nav aria-label="Article navigation" className="mt-8 flex justify-between border-t border-border pt-2 text-sm text-muted-foreground">
                <Link href="/blog" className="flex min-h-11 items-center gap-1.5 hover:text-primary-text focus-visible:text-primary-text">
                    <ArrowLeft size={15} aria-hidden="true" />
                    All writing
                </Link>
                <Link href="/" className="flex min-h-11 items-center gap-1.5 hover:text-primary-text focus-visible:text-primary-text">
                    Portfolio
                    <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
            </nav>
        </>
    );
}
