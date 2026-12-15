import { createReader } from "@keystatic/core/reader";
import config from "../../keystatic.config";

export const posts = createReader(process.cwd(), config).collections.posts;

export async function publishedPosts() {
    const entries = await posts.all();
    return entries.sort((a, b) => b.entry.date.localeCompare(a.entry.date));
}
