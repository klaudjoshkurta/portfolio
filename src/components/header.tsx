import ThemeToggle from "./theme-toggle";
import { InlineScript } from "./inline-script";
import { THEME_STORAGE_KEY } from "@/lib/theme";

export default function PageShell({ children }: { children: React.ReactNode }) {
    return (
        <main
            className="group min-h-screen bg-linear-to-b from-[#f8f8f8] to-[#ededed] to-65% px-6 pt-9.75 pb-24 max-[600px]:pb-16 text-[#303030] data-[theme=dark]:scheme-dark data-[theme=dark]:from-[#191919] data-[theme=dark]:to-[#101010] data-[theme=dark]:text-[#cecece] data-[theme=system]:dark:scheme-dark data-[theme=system]:dark:from-[#191919] data-[theme=system]:dark:to-[#101010] data-[theme=system]:dark:text-[#cecece] max-[600px]:pt-6 **:focus-visible:outline-2 **:focus-visible:outline-offset-[5px] **:focus-visible:outline-[#898989]"
            data-theme="system"
            // The inline script below may swap the theme before React hydrates; keep the DOM's value.
            suppressHydrationWarning
        >
            {/* Apply the saved theme before first paint, so there's no flash of the wrong one. */}
            <InlineScript
                html={`(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")document.currentScript.parentElement.setAttribute("data-theme",t)}catch(e){}})()`}
            />

            <header className="flex justify-center">
                <ThemeToggle />
            </header>
            {children}
        </main>
    );
}
