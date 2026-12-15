import Link from "next/link";
import PostList from "@/components/post-list";

export const metadata = {
    title: "Blog | Klaudjo Shkurta",
    description: "Notes on learning native Android and building apps in Athens.",
    alternates: { canonical: "/blog" },
};

export default function Blog() {
    return (
        <section className="text-center">
            <Link href="/#blog" className="text-sm hover:underline underline-offset-4">← Klaudjo Shkurta</Link>
            <h1 className="mt-6 text-5xl font-medium tracking-tight sm:text-6xl">Blog</h1>
            <p className="mx-auto mt-4 mb-8 max-w-sm text-lg text-balance opacity-75">
                Notes on learning native Android and building apps in Athens.
            </p>
            <PostList />
        </section>
    );
}
