import { AuthGuard } from "@/components/AuthGuard";
import { Toaster } from "@/components/ui/sonner";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { ThemeProvider } from "next-themes";
import { Suspense, lazy } from "react";

// ─── Lazy page imports ─────────────────────────────────────────────────────────

const LandingPage = lazy(() => import("@/pages/LandingPage"));
const LoginPage = lazy(() => import("@/pages/LoginPage"));
const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const FolderPage = lazy(() => import("@/pages/FolderPage"));
const ProfilePage = lazy(() => import("@/pages/ProfilePage"));
const SearchPage = lazy(() => import("@/pages/SearchPage"));
const StoragePage = lazy(() => import("@/pages/StoragePage"));

// ─── Auth-aware redirect helper ────────────────────────────────────────────────

function AuthRedirectWrapper({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isInitializing } = useInternetIdentity();

  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Suspense fallback={<PageLoader />}>
        <LoginPage />
      </Suspense>
    );
  }

  return <>{children}</>;
}

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Loader2 className="h-7 w-7 animate-spin text-primary" />
    </div>
  );
}

// ─── Routes ────────────────────────────────────────────────────────────────────

const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LandingPage />
    </Suspense>
  ),
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LoginPage />
    </Suspense>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <AuthRedirectWrapper>
      <AuthGuard>
        <Suspense fallback={<PageLoader />}>
          <DashboardPage />
        </Suspense>
      </AuthGuard>
    </AuthRedirectWrapper>
  ),
});

const folderRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/folder/$folderId",
  component: () => (
    <AuthRedirectWrapper>
      <AuthGuard>
        <Suspense fallback={<PageLoader />}>
          <FolderPage />
        </Suspense>
      </AuthGuard>
    </AuthRedirectWrapper>
  ),
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: () => (
    <AuthRedirectWrapper>
      <AuthGuard>
        <Suspense fallback={<PageLoader />}>
          <ProfilePage />
        </Suspense>
      </AuthGuard>
    </AuthRedirectWrapper>
  ),
});

const searchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/search",
  component: () => (
    <AuthRedirectWrapper>
      <AuthGuard>
        <Suspense fallback={<PageLoader />}>
          <SearchPage />
        </Suspense>
      </AuthGuard>
    </AuthRedirectWrapper>
  ),
});

const storageRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/storage",
  component: () => (
    <AuthRedirectWrapper>
      <AuthGuard>
        <Suspense fallback={<PageLoader />}>
          <StoragePage />
        </Suspense>
      </AuthGuard>
    </AuthRedirectWrapper>
  ),
});

// ─── Router ────────────────────────────────────────────────────────────────────

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  dashboardRoute,
  folderRoute,
  profileRoute,
  searchRoute,
  storageRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// ─── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <RouterProvider router={router} />
      <Toaster richColors position="bottom-right" />
    </ThemeProvider>
  );
}
