import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { useAuth } from "@/hooks/use-auth";
import { useStorageSummary } from "@/hooks/use-storage";
import { useProfile } from "@/hooks/use-storage";
import { useLocation, useNavigate } from "@tanstack/react-router";
import {
  Database,
  FolderOpen,
  HardDrive,
  LogOut,
  Monitor,
  Moon,
  Search,
  Sun,
  User,
} from "lucide-react";
import { useTheme } from "next-themes";

const STORAGE_QUOTA_BYTES = 10 * 1024 * 1024 * 1024; // 10 GB default

function formatBytes(bytes: number | bigint): string {
  const n = typeof bytes === "bigint" ? Number(bytes) : bytes;
  if (n === 0) return "0 B";
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

const navItems = [
  {
    label: "My Drive",
    href: "/dashboard",
    icon: HardDrive,
    ocid: "sidebar.my_drive.link",
  },
  {
    label: "Search",
    href: "/search",
    icon: Search,
    ocid: "sidebar.search.link",
  },
  {
    label: "Storage",
    href: "/storage",
    icon: Database,
    ocid: "sidebar.storage.link",
  },
  {
    label: "Profile",
    href: "/profile",
    icon: User,
    ocid: "sidebar.profile.link",
  },
];

export function AppSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const { logout } = useAuth();
  const { data: summary } = useStorageSummary();
  const { data: profile } = useProfile();

  const totalSize = Number(summary?.totalSize ?? 0n);
  const usedPct = Math.min((totalSize / STORAGE_QUOTA_BYTES) * 100, 100);
  const displayName = profile?.displayName ?? "User";
  const initials = displayName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Sidebar className="border-r border-border bg-sidebar">
      {/* Header / Brand */}
      <SidebarHeader className="px-4 py-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shadow-soft">
            <FolderOpen className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-semibold text-lg text-sidebar-foreground tracking-tight">
            DriveNest
          </span>
        </div>
      </SidebarHeader>

      <SidebarSeparator />

      {/* Navigation */}
      <SidebarContent className="px-2 py-3">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const active =
                  location.pathname === item.href ||
                  location.pathname.startsWith(`${item.href}/`);
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      data-ocid={item.ocid}
                      isActive={active}
                      onClick={() => navigate({ to: item.href })}
                      className="w-full justify-start gap-3 rounded-lg transition-smooth"
                    >
                      <item.icon className="w-4 h-4 shrink-0" />
                      <span className="font-body">{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Storage usage */}
        <div className="mx-2 mt-4 p-3 bg-secondary/50 rounded-xl border border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-foreground">Storage</span>
            <span className="text-xs text-muted-foreground">
              {formatBytes(totalSize)} / 10 GB
            </span>
          </div>
          <Progress
            data-ocid="sidebar.storage_bar"
            value={usedPct}
            className="h-1.5"
          />
          <p className="text-xs text-muted-foreground mt-1.5">
            {summary
              ? `${Number(summary.totalImages)} files · ${Number(summary.totalFolders)} folders`
              : "Loading…"}
          </p>
        </div>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="px-4 py-4 border-t border-border space-y-2">
        {/* Theme toggle */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              data-ocid="sidebar.theme_toggle"
              variant="ghost"
              size="sm"
              className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground transition-smooth"
            >
              {theme === "dark" ? (
                <Moon className="w-4 h-4" />
              ) : theme === "light" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Monitor className="w-4 h-4" />
              )}
              <span className="font-body text-sm">
                {theme === "dark"
                  ? "Dark"
                  : theme === "light"
                    ? "Light"
                    : "System"}
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" side="top">
            <DropdownMenuItem
              data-ocid="sidebar.theme.light"
              onClick={() => setTheme("light")}
            >
              <Sun className="w-4 h-4 mr-2" /> Light
            </DropdownMenuItem>
            <DropdownMenuItem
              data-ocid="sidebar.theme.dark"
              onClick={() => setTheme("dark")}
            >
              <Moon className="w-4 h-4 mr-2" /> Dark
            </DropdownMenuItem>
            <DropdownMenuItem
              data-ocid="sidebar.theme.system"
              onClick={() => setTheme("system")}
            >
              <Monitor className="w-4 h-4 mr-2" /> System
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User avatar + logout */}
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8 shrink-0">
            <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate text-foreground">
              {displayName}
            </p>
          </div>
          <Button
            data-ocid="sidebar.logout_button"
            variant="ghost"
            size="icon"
            className="shrink-0 text-muted-foreground hover:text-destructive transition-smooth"
            onClick={logout}
            aria-label="Logout"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
