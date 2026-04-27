import { j as jsxRuntimeExports } from "./index-BQoiXUuM.js";
import { b as useStorageSummary, D as Database, H as HardDrive, L as Layout, S as Skeleton, P as Progress } from "./Layout-BrJrD702.js";
import { B as Badge } from "./badge-B6xLM_Wq.js";
import { C as Card } from "./card-BbUVFVqo.js";
import { F as Folder } from "./folder-RLsfPOt5.js";
import { I as Image } from "./image-DHeNat9B.js";
import { m as motion } from "./proxy-CZMOCuqP.js";
const QUOTA = 10 * 1024 * 1024 * 1024;
function formatBytes(n) {
  const v = typeof n === "bigint" ? Number(n) : n;
  if (v === 0) return "0 B";
  if (v < 1024 * 1024) return `${(v / 1024).toFixed(1)} KB`;
  if (v < 1024 * 1024 * 1024) return `${(v / (1024 * 1024)).toFixed(1)} MB`;
  return `${(v / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}
function StoragePage() {
  const { data: summary, isLoading } = useStorageSummary();
  const totalSize = Number((summary == null ? void 0 : summary.totalSize) ?? 0n);
  const usedPct = Math.min(totalSize / QUOTA * 100, 100);
  const stats = [
    {
      label: "Folders",
      value: summary ? Number(summary.totalFolders) : null,
      icon: Folder,
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      label: "Images",
      value: summary ? Number(summary.totalImages) : null,
      icon: Image,
      color: "text-accent",
      bg: "bg-accent/10"
    },
    {
      label: "Used Space",
      value: summary ? formatBytes(summary.totalSize) : null,
      icon: Database,
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      label: "Free Space",
      value: summary ? formatBytes(QUOTA - totalSize) : null,
      icon: HardDrive,
      color: "text-accent",
      bg: "bg-accent/10"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      headerContent: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { className: "w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Storage" })
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto space-y-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground tracking-tight", children: "Storage Overview" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Track your file usage and available space." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.35 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border border-border rounded-xl p-6 shadow-soft", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg gradient-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { className: "w-4 h-4 text-white" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-base text-foreground", children: "Cloud Storage" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Your personal DriveNest storage" })
                  ] })
                ] }),
                isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-28" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "font-mono text-sm", children: [
                  formatBytes(totalSize),
                  " / 10 GB"
                ] })
              ] }),
              isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full rounded-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                Progress,
                {
                  "data-ocid": "storage.usage_progress",
                  value: usedPct,
                  className: "h-3 rounded-full"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-2", children: [
                usedPct.toFixed(1),
                "% used · ",
                (100 - usedPct).toFixed(1),
                "% free"
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: stats.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: i * 0.07, duration: 0.3 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border border-border rounded-xl p-5 shadow-soft flex items-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-10 h-10 rounded-lg ${s.bg} flex items-center justify-center shrink-0`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: `w-5 h-5 ${s.color}` })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: s.label }),
                s.value === null ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-16" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-foreground", children: s.value })
              ] })
            ] })
          },
          s.label
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-muted/30 border border-border rounded-xl p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-foreground mb-3", children: "Storage Tips" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary mt-0.5", children: "•" }),
              "Compress large images before uploading to save space."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary mt-0.5", children: "•" }),
              "Delete unused folders and images regularly."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary mt-0.5", children: "•" }),
              "Use descriptive folder names for easier navigation."
            ] })
          ] })
        ] })
      ] })
    }
  );
}
export {
  StoragePage as default
};
