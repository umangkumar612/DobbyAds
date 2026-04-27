import { c as createLucideIcon, u as useNavigate, r as reactExports, j as jsxRuntimeExports, b as ue } from "./index-BQoiXUuM.js";
import { u as useAuth, a as useProfile, b as useStorageSummary, c as useFolders, d as useImages, L as Layout, A as Avatar, e as AvatarFallback, D as Database, S as Skeleton, P as Progress, H as HardDrive, f as useCreateFolder } from "./Layout-BrJrD702.js";
import { B as Badge } from "./badge-B6xLM_Wq.js";
import { m as motion, B as Button, F as FolderOpen } from "./proxy-CZMOCuqP.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-BbUVFVqo.js";
import { F as FolderPlus, L as LayoutGrid, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-CzheWQpb.js";
import { I as Input } from "./input-CrlJdfSc.js";
import { L as Label } from "./label-CMUo-kfJ.js";
import { u as useAppStore } from "./app-store-Biom1BGa.js";
import { I as Image } from "./image-DHeNat9B.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M3 18h.01", key: "1tta3j" }],
  ["path", { d: "M3 6h.01", key: "1rqtza" }],
  ["path", { d: "M8 12h13", key: "1za7za" }],
  ["path", { d: "M8 18h13", key: "1lx6n3" }],
  ["path", { d: "M8 6h13", key: "ik3vkj" }]
];
const List = createLucideIcon("list", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode);
const QUOTA_BYTES = 1073741824;
function formatBytes(n) {
  const v = typeof n === "bigint" ? Number(n) : n;
  if (v === 0) return "0 B";
  if (v < 1048576) return `${(v / 1024).toFixed(1)} KB`;
  if (v < 1073741824) return `${(v / 1048576).toFixed(1)} MB`;
  return `${(v / 1073741824).toFixed(2)} GB`;
}
function getInitials(name) {
  return name.split(/\s+/).map((w) => w[0] ?? "").slice(0, 2).join("").toUpperCase() || "U";
}
function StatCard({ label, value, icon, loading }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-soft", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex items-center gap-4 p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wide mb-0.5", children: label }),
      loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-16" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold text-foreground font-display", children: value })
    ] })
  ] }) });
}
function FolderCard({ folder, onClick }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      "data-ocid": "dashboard.folder_card",
      onClick,
      className: "group w-full text-left rounded-xl border border-border bg-card p-4 shadow-soft hover:shadow-elevated hover:border-primary/30 transition-smooth cursor-pointer",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-smooth flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "h-5 w-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground truncate text-sm", children: folder.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: new Date(
            Number(folder.createdAt) / 1e6
          ).toLocaleDateString() }),
          folder.size !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatBytes(folder.size) })
        ] })
      ] })
    }
  );
}
function ImageThumbCard({ image }) {
  const [imgError, setImgError] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "dashboard.image_card",
      className: "rounded-xl border border-border bg-card overflow-hidden shadow-soft hover:shadow-elevated transition-smooth",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-square bg-muted flex items-center justify-center overflow-hidden", children: image.url && !imgError ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: image.url,
            alt: image.name,
            className: "w-full h-full object-cover",
            onError: () => setImgError(true)
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-8 w-8 text-muted-foreground/50" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground truncate", children: image.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: formatBytes(image.size) })
        ] })
      ]
    }
  );
}
function EmptyState({
  icon,
  title,
  description,
  action
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "dashboard.empty_state",
      className: "flex flex-col items-center justify-center py-10 px-4 text-center rounded-xl border border-dashed border-border bg-muted/20",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground mb-3", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 max-w-xs", children: description }),
        action && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: action })
      ]
    }
  );
}
function CreateFolderDialog({ open, onOpenChange }) {
  const [name, setName] = reactExports.useState("");
  const createFolder = useCreateFolder();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    try {
      await createFolder.mutateAsync({ name: trimmed });
      ue.success(`Folder "${trimmed}" created`);
      setName("");
      onOpenChange(false);
    } catch {
      ue.error("Failed to create folder");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      "data-ocid": "dashboard.create_folder.dialog",
      className: "sm:max-w-md",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Create New Folder" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 py-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "folder-name", children: "Folder Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "folder-name",
                "data-ocid": "dashboard.create_folder.input",
                placeholder: "e.g. Marketing Assets",
                value: name,
                onChange: (e) => setName(e.target.value),
                onKeyDown: (e) => e.key === "Enter" && handleSubmit(e),
                autoFocus: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                "data-ocid": "dashboard.create_folder.cancel_button",
                onClick: () => {
                  setName("");
                  onOpenChange(false);
                },
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                "data-ocid": "dashboard.create_folder.submit_button",
                disabled: !name.trim() || createFolder.isPending,
                children: createFolder.isPending ? "Creating…" : "Create Folder"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function DashboardPage() {
  const navigate = useNavigate();
  const { principalId } = useAuth();
  const { viewMode, setViewMode } = useAppStore();
  const { data: profile } = useProfile();
  const [createFolderOpen, setCreateFolderOpen] = reactExports.useState(false);
  const { data: summary, isLoading: summaryLoading } = useStorageSummary();
  const { data: folders, isLoading: foldersLoading } = useFolders(null);
  const firstFolderId = folders && folders.length > 0 ? folders[0].id : null;
  const { data: firstFolderImages, isLoading: imagesLoading } = useImages(firstFolderId);
  const allFolders = folders ?? [];
  const recentFolders = allFolders.slice(0, 4);
  const recentImages = (firstFolderImages ?? []).slice(0, 4);
  const usedBytes = Number((summary == null ? void 0 : summary.totalSize) ?? 0n);
  const usedPct = Math.min(usedBytes / QUOTA_BYTES * 100, 100);
  const displayName = (profile == null ? void 0 : profile.displayName) ?? (principalId ? `${principalId.slice(0, 5)}…${principalId.slice(-3)}` : "User");
  const initials = getInitials(displayName);
  const headerContent = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(HardDrive, { className: "w-4 h-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "My Drive" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          "data-ocid": "dashboard.view_grid_toggle",
          variant: viewMode === "grid" ? "default" : "ghost",
          size: "icon",
          className: "h-8 w-8",
          onClick: () => setViewMode("grid"),
          "aria-label": "Grid view",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "w-4 h-4" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          "data-ocid": "dashboard.view_list_toggle",
          variant: viewMode === "list" ? "default" : "ghost",
          size: "icon",
          className: "h-8 w-8",
          onClick: () => setViewMode("list"),
          "aria-label": "List view",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(List, { className: "w-4 h-4" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          "data-ocid": "dashboard.new_folder_button",
          size: "sm",
          className: "gap-1.5",
          onClick: () => setCreateFolderOpen(true),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            "New Folder"
          ]
        }
      )
    ] })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { headerContent, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto space-y-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              "data-ocid": "dashboard.welcome_card",
              className: "border-border shadow-soft overflow-hidden",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 flex-wrap sm:flex-nowrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "h-14 w-14 border-2 border-primary/20 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary font-bold text-lg font-display", children: initials }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold text-foreground font-display truncate", children: [
                    "Welcome back,",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: displayName }),
                    " 👋"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1 text-muted-foreground text-xs flex-wrap", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-3.5 w-3.5 flex-shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Account created 2025" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: "Free Plan · 1 GB quota" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    "data-ocid": "dashboard.welcome_new_folder_button",
                    onClick: () => setCreateFolderOpen(true),
                    className: "hidden sm:flex gap-1.5 flex-shrink-0",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(FolderPlus, { className: "h-4 w-4" }),
                      "New Folder"
                    ]
                  }
                )
              ] }) })
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: 0.08 },
          className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
          "data-ocid": "dashboard.stats_row",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                label: "Total Folders",
                value: String(Number((summary == null ? void 0 : summary.totalFolders) ?? 0n)),
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "h-5 w-5" }),
                loading: summaryLoading
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                label: "Total Images",
                value: String(Number((summary == null ? void 0 : summary.totalImages) ?? 0n)),
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-5 w-5" }),
                loading: summaryLoading
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                label: "Storage Used",
                value: formatBytes(usedBytes),
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { className: "h-5 w-5" }),
                loading: summaryLoading
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: 0.14 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Card,
            {
              "data-ocid": "dashboard.storage_card",
              className: "border-border shadow-soft",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm font-semibold text-foreground font-display", children: "Storage Usage" }),
                  summaryLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-36" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                    formatBytes(usedBytes),
                    " used of ",
                    formatBytes(QUOTA_BYTES)
                  ] })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-1", children: [
                  summaryLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full rounded-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Progress,
                    {
                      value: usedPct,
                      "data-ocid": "dashboard.storage_progress",
                      className: "h-3 rounded-full"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mt-2 text-xs text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      usedPct.toFixed(1),
                      "% used"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      (100 - usedPct).toFixed(1),
                      "% free"
                    ] })
                  ] })
                ] })
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: 0.2 },
          "data-ocid": "dashboard.recent_folders_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold text-foreground font-display", children: "Recent Folders" }),
              allFolders.length > 4 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                allFolders.length,
                " total"
              ] })
            ] }),
            foldersLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-xl" }, i)) }) : recentFolders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              EmptyState,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "h-7 w-7" }),
                title: "No folders yet",
                description: "Create your first folder to start organising your files.",
                action: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    "data-ocid": "dashboard.folders.empty_create_button",
                    onClick: () => setCreateFolderOpen(true),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(FolderPlus, { className: "w-4 h-4 mr-1.5" }),
                      "Create Folder"
                    ]
                  }
                )
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: recentFolders.map((folder, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.95 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.25, delay: index * 0.05 },
                "data-ocid": `dashboard.folder.item.${index + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  FolderCard,
                  {
                    folder,
                    onClick: () => navigate({
                      to: "/folder/$folderId",
                      params: { folderId: folder.id }
                    })
                  }
                )
              },
              folder.id
            )) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: 0.26 },
          "data-ocid": "dashboard.recent_images_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold text-foreground font-display", children: "Recent Images" }) }),
            imagesLoading && firstFolderId ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square rounded-xl" }, i)) }) : recentImages.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              EmptyState,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-7 w-7" }),
                title: "No images uploaded",
                description: "Open a folder and upload your first image to see it here."
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: recentImages.map((image, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.95 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.25, delay: index * 0.05 },
                "data-ocid": `dashboard.image.item.${index + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ImageThumbCard, { image })
              },
              image.id
            )) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CreateFolderDialog,
      {
        open: createFolderOpen,
        onOpenChange: setCreateFolderOpen
      }
    )
  ] });
}
export {
  DashboardPage as default
};
