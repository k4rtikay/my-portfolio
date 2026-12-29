import { notFound } from "next/navigation";
import { formatDate, posts } from "@/content/blog";
import { socialImage } from "@/lib/social-image";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
    return posts.map(({ slug }) => ({ slug }));
}

export async function GET(_: Request, { params }: RouteContext<"/blog/[slug]/social.png">) {
    const { slug } = await params;
    const post = posts.find(post => post.slug === slug) ?? notFound();
    return socialImage(post.title, formatDate(post.published), true);
}
