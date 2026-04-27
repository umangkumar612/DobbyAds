import { a as useInternetIdentity, u as useNavigate, r as reactExports, j as jsxRuntimeExports, L as LoaderCircle } from "./index-BQoiXUuM.js";
import { m as motion, F as FolderOpen, B as Button } from "./proxy-CZMOCuqP.js";
import { C as Card } from "./card-BbUVFVqo.js";
function LoginPage() {
  const { login, isAuthenticated, isInitializing, isLoggingIn } = useInternetIdentity();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, navigate]);
  const isLoading = isInitializing || isLoggingIn;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex items-center justify-center p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/4 left-1/4 w-80 h-80 bg-primary/8 rounded-full blur-3xl pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-1/4 right-1/3 w-56 h-56 bg-accent/8 rounded-full blur-3xl pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "w-full max-w-sm relative",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border border-border shadow-elevated rounded-2xl p-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center mb-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center shadow-soft mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "w-7 h-7 text-white" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground tracking-tight", children: "DriveNest" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1 text-center", children: "Sign in to access your personal cloud storage" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                "data-ocid": "login.submit_button",
                size: "lg",
                className: "w-full gap-2 shadow-soft",
                onClick: login,
                disabled: isLoading,
                children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
                  isInitializing ? "Loading…" : "Connecting…"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "Sign in with Internet Identity" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground text-center mt-5 leading-relaxed", children: [
              "Internet Identity is a secure, passwordless authentication system.",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "https://identity.ic0.app/",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "text-primary hover:underline",
                  children: "Learn more"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground mt-5", children: [
            "Don't have an account?",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": "login.create_account_link",
                className: "text-primary hover:underline font-medium",
                onClick: login,
                children: "Create one with Internet Identity"
              }
            )
          ] })
        ]
      }
    )
  ] });
}
export {
  LoginPage as default
};
