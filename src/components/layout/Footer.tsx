export function Footer() {
    return (
        <footer className="w-full border-t border-ink/10 py-8 bg-background">
            <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center text-sm text-ink/70">
                <p className="mb-4 md:mb-0">© {new Date().getFullYear()} Shaktivel Prabhakar</p>
                <p className="font-mono text-xs uppercase tracking-wider">Chennai, India &middot; Open to Full-Time Roles</p>
            </div>
        </footer>
    );
}
