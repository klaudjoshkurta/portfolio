import React, { cache } from "react";
import Markdoc from "@markdoc/markdoc";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/lib/posts";
import { Cover, PostDate } from "../post-details";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
    return (await posts.list()).map(slug => ({ slug }));
}

const getPost = cache(async (slug: string) => (await posts.read(slug)) ?? notFound());

export async function generateMetadata({ params }: Props) {
    const { slug } = await params;
    const post = await getPost(slug);
    const url = `/blog/${slug}`;
    return {
        title: `${post.title} | Klaudjo Shkurta`,
        description: post.excerpt,
        alternates: { canonical: url },
        openGraph: {
            type: "article" as const,
            title: post.title,
            url,
            images: post.cover ? [{ url: post.cover, alt: post.coverAlt }] : [],
        },
    };
}

export default async function Post({ params }: Props) {
    const post = await getPost((await params).slug);
    const { node } = await post.body();

    return (
        <article>
            <div className="mb-6 flex items-center justify-between gap-3">
                <Link href="/blog" className="font-medium hover:underline underline-offset-4">← All posts</Link>
                <PostDate date={post.date} />
            </div>
            <h1 className="text-center text-4xl font-medium tracking-tight text-balance sm:text-5xl">
                {post.cover ? (
                    <>
                        <span className="sr-only">{post.title}</span>
                        <Cover {...post} />
                    </>
                ) : post.title}
            </h1>
            <div className="mx-auto mt-8 max-w-165">
                <div className="flex items-center gap-3 border-b border-current/10 pb-6">
                    <span aria-hidden="true" className="grid size-10 -rotate-6 place-items-center rounded-full border-[3px] border-white bg-[#f5f163] text-sm font-bold text-black shadow-sm">KS</span>
                    <Link href="/" className="font-medium hover:underline underline-offset-4">Klaudjo Shkurta</Link>
                </div>
                <div className="mt-8 space-y-6 text-lg leading-[1.8] sm:text-[19px] [&>p:first-child]:text-xl [&>p:first-child]:leading-relaxed sm:[&>p:first-child]:text-2xl [&_h2]:mt-14 [&_h2]:text-3xl [&_h2]:leading-tight [&_h2]:font-medium [&_h2]:tracking-tight [&_h2]:text-balance sm:[&_h2]:text-4xl [&_ul]:list-disc [&_ol]:list-decimal [&_li]:ml-6 [&_li]:mb-3 [&_li]:pl-2 [&_a]:underline [&_a]:underline-offset-4">
                    {Markdoc.renderers.react(Markdoc.transform(node.children), React)}
                </div>
                <Link href="/blog" className="mt-14 block border-t border-current/10 pt-8 font-medium hover:underline underline-offset-4">← All posts</Link>
            </div>
        </article>
    );
}
