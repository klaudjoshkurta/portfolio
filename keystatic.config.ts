import { collection, config, fields, singleton } from "@keystatic/core";

export default config({
    storage: { kind: "github", repo: "klaudjoshkurta/portfolio" },
    singletons: {
        home: singleton({
            label: "Home",
            path: "src/content/home",
            schema: {
                name: fields.text({ label: "Name", validation: { isRequired: true } }),
                headline: fields.text({ label: "Headline", validation: { isRequired: true } }),
                contactHeading: fields.text({ label: "Contact heading" }),
                githubUrl: fields.url({ label: "GitHub URL" }),
                linkedinUrl: fields.url({ label: "LinkedIn URL" }),
                emailUrl: fields.url({ label: "Email URL", description: "Use mailto:you@example.com." }),
            },
        }),
    },
    collections: {
        posts: collection({
            label: "Blog posts",
            slugField: "title",
            path: "src/content/posts/*",
            format: { contentField: "body" },
            schema: {
                title: fields.slug({ name: { label: "Title", validation: { isRequired: true } } }),
                date: fields.date({ label: "Published", validation: { isRequired: true } }),
                excerpt: fields.text({ label: "Excerpt", multiline: true }),
                cover: fields.image({
                    label: "Cover",
                    directory: "public/images/posts",
                    publicPath: "/images/posts/",
                }),
                coverAlt: fields.text({ label: "Cover description" }),
                body: fields.markdoc({ label: "Post" }),
            },
        }),
        projects: collection({
            label: "Projects",
            slugField: "title",
            path: "src/content/projects/*",
            format: { contentField: "summary" },
            schema: {
                title: fields.slug({ name: { label: "Title", validation: { isRequired: true } } }),
                url: fields.url({ label: "Project URL" }),
                icon: fields.image({
                    label: "Icon",
                    description: "Sticker artwork shown in the project grid, with its outline and shadow already in the image. Use a PNG or SVG with a transparent background. Leave empty to show the first letter of the title.",
                    directory: "public/images/projects",
                    publicPath: "/images/projects/",
                }),
                linkLabel: fields.text({
                    label: "Button label",
                    description: "Text of the button in the project's bottom sheet that opens the URL, such as \"Join closed beta\". Leave empty for \"Open <title>\".",
                }),
                wordmark: fields.image({
                    label: "Wordmark",
                    description: "Optional logo with the app's name, shown at the top of the project's bottom sheet in place of the icon and title. Use a PNG or SVG with a transparent background, drawn for a light background.",
                    directory: "public/images/projects",
                    publicPath: "/images/projects/",
                }),
                wordmarkDark: fields.image({
                    label: "Wordmark (dark mode)",
                    description: "Optional version of the wordmark for dark mode, with light lettering. Leave empty to use the wordmark as it is.",
                    directory: "public/images/projects",
                    publicPath: "/images/projects/",
                }),
                summary: fields.markdoc({ label: "Summary" }),
            },
        }),
    },
});
