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
                summary: fields.markdoc({ label: "Summary" }),
            },
        }),
    },
});
