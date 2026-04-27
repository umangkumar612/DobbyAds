import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, L as LoaderCircle, b as ue } from "./index-BQoiXUuM.js";
import { u as useAuth, a as useProfile, b as useStorageSummary, a2 as useSaveProfile, L as Layout, A as Avatar, e as AvatarFallback, S as Skeleton, a3 as User, X, H as HardDrive, P as Progress, V as Separator, a4 as LogOut } from "./Layout-BrJrD702.js";
import { B as Badge } from "./badge-B6xLM_Wq.js";
import { m as motion, B as Button } from "./proxy-CZMOCuqP.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-BbUVFVqo.js";
import { I as Input } from "./input-CrlJdfSc.js";
import { L as Label } from "./label-CMUo-kfJ.js";
import { S as Shield } from "./shield-l1KS1LcU.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M18 22H4a2 2 0 0 1-2-2V6", key: "pblm9e" }],
  ["path", { d: "m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18", key: "nf6bnh" }],
  ["circle", { cx: "12", cy: "8", r: "2", key: "1822b1" }],
  ["rect", { width: "16", height: "16", x: "6", y: "2", rx: "2", key: "12espp" }]
];
const Images = createLucideIcon("images", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode);
function formatBytes(bytes) {
  const n = Number(bytes);
  if (n === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(n) / Math.log(1024));
  return `${(n / 1024 ** i).toFixed(1)} ${units[i]}`;
}
const STORAGE_LIMIT_BYTES = 1073741824n;
function storagePercent(used) {
  const pct = Number(used) / Number(STORAGE_LIMIT_BYTES) * 100;
  return Math.min(pct, 100);
}
function CopyButton({ value }) {
  const [copied, setCopied] = reactExports.useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2e3);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Button,
    {
      "data-ocid": "profile.copy_principal_button",
      variant: "ghost",
      size: "sm",
      onClick: handleCopy,
      className: "h-8 w-8 p-0 shrink-0 text-muted-foreground hover:text-foreground transition-colors",
      "aria-label": "Copy Principal ID",
      children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3.5 h-3.5 text-accent" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" })
    }
  );
}
function StorageStat({
  icon,
  label,
  value,
  isLoading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 bg-muted/40 rounded-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 bg-primary/10 rounded-md text-primary", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-12 mt-0.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: value })
    ] })
  ] });
}
function ProfilePage() {
  const { principalId, logout } = useAuth();
  const { data: profile, isLoading: profileLoading, isFetched } = useProfile();
  const { data: storage, isLoading: storageLoading } = useStorageSummary();
  const saveProfile = useSaveProfile();
  const [displayName, setDisplayName] = reactExports.useState("");
  const [dirty, setDirty] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (isFetched && profile) {
      setDisplayName(profile.displayName);
    }
  }, [isFetched, profile]);
  const initials = displayName.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2) || "U";
  const truncatedPrincipal = principalId ? `${principalId.slice(0, 10)}...${principalId.slice(-6)}` : "—";
  const handleSave = async () => {
    try {
      await saveProfile.mutateAsync({ displayName: displayName.trim() });
      ue.success("Profile saved successfully");
      setDirty(false);
    } catch {
      ue.error("Failed to save profile");
    }
  };
  const handleCancel = () => {
    setDisplayName((profile == null ? void 0 : profile.displayName) ?? "");
    setDirty(false);
  };
  const usedBytes = (storage == null ? void 0 : storage.totalSize) ?? 0n;
  const pct = storagePercent(usedBytes);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      headerContent: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Profile" })
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto space-y-6 pb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground tracking-tight", children: "Your Profile" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Manage your display name, review storage usage, and account details." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.35 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border border-border shadow-soft overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-20 gradient-primary opacity-80" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0 px-6 pb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "-mt-10 mb-4 flex items-end gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "w-20 h-20 border-4 border-card shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary text-primary-foreground text-2xl font-display font-bold", children: profileLoading ? "…" : initials }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pb-1", children: profileLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-36 mb-1" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-28" })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-lg text-foreground leading-tight", children: displayName || "Anonymous User" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono", children: truncatedPrincipal })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-auto pb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3 h-3" }),
                  "Internet Identity"
                ] }) })
              ] }) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.35, delay: 0.08 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border border-border shadow-soft", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-display font-semibold flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-primary" }),
                "Display Name"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "display-name", className: "text-sm", children: "Name shown on your profile" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      "data-ocid": "profile.display_name.input",
                      id: "display-name",
                      placeholder: "Your full name",
                      value: displayName,
                      onChange: (e) => {
                        setDisplayName(e.target.value);
                        setDirty(true);
                      },
                      disabled: profileLoading,
                      className: "max-w-sm"
                    }
                  )
                ] }),
                dirty && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, height: 0 },
                    animate: { opacity: 1, height: "auto" },
                    className: "flex items-center gap-2",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          "data-ocid": "profile.save_button",
                          onClick: handleSave,
                          disabled: !displayName.trim() || saveProfile.isPending,
                          size: "sm",
                          className: "gap-2",
                          children: saveProfile.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }),
                            "Saving…"
                          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-3.5 h-3.5" }),
                            "Save Changes"
                          ] })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          "data-ocid": "profile.cancel_button",
                          variant: "ghost",
                          size: "sm",
                          onClick: handleCancel,
                          disabled: saveProfile.isPending,
                          className: "gap-2 text-muted-foreground hover:text-foreground",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" }),
                            "Cancel"
                          ]
                        }
                      )
                    ]
                  }
                )
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.35, delay: 0.14 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border border-border shadow-soft", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-display font-semibold flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(HardDrive, { className: "w-4 h-4 text-primary" }),
                "Storage Overview"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between text-sm", children: storageLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Skeleton,
                      {
                        className: "h-4 w-20",
                        "data-ocid": "profile.storage.loading_state"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16" })
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                      formatBytes(usedBytes),
                      " used"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                      "of ",
                      formatBytes(STORAGE_LIMIT_BYTES)
                    ] })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Progress,
                    {
                      "data-ocid": "profile.storage_progress",
                      value: storageLoading ? 0 : pct,
                      className: "h-2.5"
                    }
                  ),
                  !storageLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    pct.toFixed(1),
                    "% of storage used"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    StorageStat,
                    {
                      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(HardDrive, { className: "w-4 h-4" }),
                      label: "Total Size",
                      value: formatBytes(usedBytes),
                      isLoading: storageLoading
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    StorageStat,
                    {
                      icon: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 flex items-center justify-center text-xs font-bold", children: "📁" }),
                      label: "Folders",
                      value: String((storage == null ? void 0 : storage.totalFolders) ?? 0n),
                      isLoading: storageLoading
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    StorageStat,
                    {
                      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Images, { className: "w-4 h-4" }),
                      label: "Images",
                      value: String((storage == null ? void 0 : storage.totalImages) ?? 0n),
                      isLoading: storageLoading
                    }
                  )
                ] })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.35, delay: 0.2 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border border-border shadow-soft", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-display font-semibold flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-primary" }),
                "Account Details"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground uppercase tracking-wider", children: "Principal ID" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "code",
                      {
                        "data-ocid": "profile.principal_id",
                        className: "flex-1 text-xs bg-muted/50 border border-border rounded-lg px-3 py-2.5 font-mono text-foreground break-all leading-relaxed",
                        children: principalId ?? "Not available"
                      }
                    ),
                    principalId && /* @__PURE__ */ jsxRuntimeExports.jsx(CopyButton, { value: principalId })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-0.5", children: "Account Type" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Internet Identity" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-0.5", children: "Member Since" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric"
                    }) })
                  ] })
                ] })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.35, delay: 0.26 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "bg-card border border-destructive/30 shadow-soft", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground", children: "Sign Out" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "You will be logged out of your DriveNest account on this device." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  "data-ocid": "profile.logout_button",
                  variant: "outline",
                  onClick: logout,
                  className: "shrink-0 gap-2 border-destructive/60 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-smooth",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4" }),
                    "Log Out"
                  ]
                }
              )
            ] }) }) })
          }
        )
      ] })
    }
  );
}
export {
  ProfilePage as default
};
