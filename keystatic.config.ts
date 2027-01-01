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
                about: fields.text({ label: "About", multiline: true }),
                aboutDetail: fields.text({ label: "About detail", multiline: true }),
                projectsHeading: fields.text({ label: "Projects heading" }),
                recognition: fields.text({ label: "Recognition", multiline: true }),
                contactHeading: fields.text({ label: "Contact heading" }),
                githubUrl: fields.url({ label: "GitHub URL" }),
                linkedinUrl: fields.url({ label: "LinkedIn URL" }),
                xUrl: fields.url({ label: "X URL" }),
                emailUrl: fields.url({ label: "Email URL", description: "Use mailto:you@example.com." }),
                androidSkills: fields.array(fields.text({ label: "Skill" }), {
                    label: "Android skills",
                    itemLabel: (props) => props.value,
                }),
                webSkills: fields.array(fields.text({ label: "Skill" }), {
                    label: "Web skills",
                    itemLabel: (props) => props.value,
                }),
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
                order: fields.integer({
                    label: "Order",
                    description: "Lower numbers appear first. Hopwise should stay first.",
                    defaultValue: 99,
                }),
                url: fields.url({ label: "Project URL" }),
                icon: fields.image({
                    label: "Icon",
                    description: "Sticker artwork shown in the project grid, with its outline and shadow already in the image. Use a PNG or SVG with a transparent background. Leave empty to show the first letter of the title.",
                    directory: "public/images/projects",
                    publicPath: "/images/projects/",
                }),
                linkLabel: fields.text({
                    label: "Button label",
                    description: "Text of the button in the project's bottom sheet that opens the URL, such as \"Visit Hopwise\". Leave empty for \"Open <title>\".",
                }),
                secondaryUrl: fields.url({ label: "Secondary URL" }),
                secondaryLinkLabel: fields.text({
                    label: "Secondary button label",
                    description: "Text of the second button, such as \"Get it on Google Play\".",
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
        experience: collection({
            label: "Experience",
            slugField: "company",
            path: "src/content/experience/*",
            format: { contentField: "summary" },
            schema: {
                company: fields.slug({ name: { label: "Company", validation: { isRequired: true } } }),
                role: fields.text({ label: "Role", validation: { isRequired: true } }),
                dates: fields.text({ label: "Dates", validation: { isRequired: true } }),
                location: fields.text({ label: "Location" }),
                order: fields.integer({
                    label: "Order",
                    description: "Lower numbers appear first.",
                    defaultValue: 99,
                }),
                summary: fields.markdoc({ label: "Summary" }),
            },
        }),
    },
});
