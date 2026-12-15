import PageShell from "@/components/header";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return (
        <PageShell>
            <div className="mx-auto mt-10 max-w-210 sm:mt-16">{children}</div>
        </PageShell>
    );
}
