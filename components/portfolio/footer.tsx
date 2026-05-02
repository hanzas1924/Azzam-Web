export function Footer() {
  return (
    <footer className="relative overflow-hidden py-8 bg-transparent border-t border-border/70">
      <div className="relative max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-mono text-xl font-bold text-foreground">
            MA<span className="text-primary">/&gt;</span>
          </div>

          <p className="font-mono text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} Mohammad Azzam. All rights reserved.
          </p>

          <p className="font-mono text-xs text-muted-foreground">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
