import { Footer } from "@/components/website/footer";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="mx-auto flex min-h-dvh flex-col bg-background selection:bg-primary-text selection:text-background md:max-w-frame md:bg-pane md:outline md:outline-foreground/10">
            <main className="mx-auto w-full max-w-[600px] flex-1 px-4 pt-28 pb-16 md:max-w-content md:px-0">
                {children}
            </main>
            <Footer />
        </div>
    );
}
