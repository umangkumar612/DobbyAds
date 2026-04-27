import { AppSidebar } from "@/components/AppSidebar";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
  /** Optional breadcrumb or toolbar rendered in the top bar */
  headerContent?: ReactNode;
}

export function Layout({ children, headerContent }: LayoutProps) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="flex flex-col min-h-screen bg-background">
        {/* Top bar */}
        <header className="sticky top-0 z-10 flex h-14 items-center gap-2 bg-card border-b border-border shadow-xs px-4">
          <SidebarTrigger
            data-ocid="layout.sidebar_trigger"
            className="-ml-1 text-muted-foreground hover:text-foreground transition-smooth"
          />
          <Separator orientation="vertical" className="h-5" />
          <div className="flex-1 min-w-0 flex items-center">
            {headerContent}
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6">{children}</main>

        {/* Footer */}
        <footer className="border-t border-border bg-muted/40 px-6 py-3">
          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </SidebarInset>
    </SidebarProvider>
  );
}
