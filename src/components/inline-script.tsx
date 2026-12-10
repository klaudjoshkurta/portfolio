/**
 * Runs a small script while the HTML is parsed, before first paint (see
 * node_modules/next/dist/docs/01-app/02-guides/preventing-flash-before-hydration.md).
 * On the client it becomes inert text/plain, which avoids React's warning about
 * rendering <script> tags.
 */
export function InlineScript({ html }: { html: string }) {
    return (
        <script
            type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
            suppressHydrationWarning
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
}
