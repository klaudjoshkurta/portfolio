import Link from "next/link";
import { RiArrowRightUpLine } from "@remixicon/react";
import { publishedPosts } from "@/lib/posts";
import { Cover, PostDate } from "@/app/blog/post-details";

export default async function PostList({ preview = false }: { preview?: boolean }) {
    const entries = await publishedPosts();
    const Heading = preview ? "h3" : "h2";

    return (
        <ul className="divide-y divide-current/10">
            {(preview ? entries.slice(0, 3) : entries).map(({ slug, entry }) => (
                <li key={slug}>
                    <Link
                        href={`/blog/${slug}`}
                        className="group/post flex flex-col items-center gap-6 py-9 sm:flex-row sm:gap-9 sm:text-left"
                    >
                        {entry.cover && (
                            <div className="w-full max-w-80 shrink-0 -rotate-3 rounded-[20px] bg-white p-1.5 shadow-[0_3px_5px_#0001,0_12px_24px_#0001] motion-safe:transition-transform group-hover/post:rotate-0 group-focus-visible/post:rotate-0 sm:w-[39%]">
                                <Cover {...entry} thumbnail />
                            </div>
                        )}
                        <div className="flex-1">
                            <PostDate date={entry.date} />
                            <Heading className="mt-2 text-[26px] leading-tight font-medium tracking-tight text-balance sm:text-[30px]">
                                {entry.title}
                            </Heading>
                            {!preview && <p className="mt-3 leading-relaxed opacity-80">{entry.excerpt}</p>}
                        </div>
                        <span className="hidden size-11 shrink-0 items-center justify-center rounded-full border-[3px] border-white bg-[#f5f163] text-[#171717] shadow-md motion-safe:transition-transform group-hover/post:rotate-12 group-hover/post:scale-110 sm:flex">
                            <RiArrowRightUpLine aria-hidden="true" />
                        </span>
                    </Link>
                </li>
            ))}
        </ul>
    );
}
