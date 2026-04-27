import { c as createLucideIcon, r as reactExports, u as useNavigate, j as jsxRuntimeExports } from "./index-BQoiXUuM.js";
import { a6 as useSearch, L as Layout, a7 as Search, S as Skeleton } from "./Layout-BrJrD702.js";
import { B as Badge } from "./badge-B6xLM_Wq.js";
import { C as Card } from "./card-BbUVFVqo.js";
import { I as Input } from "./input-CrlJdfSc.js";
import { u as useAppStore } from "./app-store-Biom1BGa.js";
import { m as motion, F as FolderOpen } from "./proxy-CZMOCuqP.js";
import { F as FileImage } from "./file-image-DjmDjWce.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m13.5 8.5-5 5", key: "1cs55j" }],
  ["path", { d: "m8.5 8.5 5 5", key: "a8mexj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
];
const SearchX = createLucideIcon("search-x", __iconNode);
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = reactExports.useState(value);
  const timerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [value, delay]);
  return debouncedValue;
}
function formatBytes(bytes) {
  if (bytes === 0) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024)
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}
function buildParentPath(folder, folderMap) {
  const segments = [];
  let current = folderMap.get(folder.parentId ?? "");
  while (current) {
    segments.unshift(current.name);
    current = folderMap.get(current.parentId ?? "");
    if (segments.length > 3) {
      segments[0] = "…";
      break;
    }
  }
  return segments.join(" › ");
}
function FolderResultCard({
  folder,
  folderMap,
  index,
  onNavigate
}) {
  const parentPath = buildParentPath(folder, folderMap);
  const sizeLabel = folder.size != null ? formatBytes(folder.size) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      "data-ocid": `search.folder.item.${index + 1}`,
      initial: { opacity: 0, y: 6 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.05, duration: 0.2 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: "bg-card border border-border rounded-xl px-4 py-3 shadow-soft hover:shadow-elevated transition-smooth cursor-pointer group",
          onClick: () => onNavigate(folder.id),
          onKeyDown: (e) => e.key === "Enter" && onNavigate(folder.id),
          "aria-label": `Open folder ${folder.name}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors duration-200", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "w-4 h-4 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: folder.name }),
              parentPath && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate mt-0.5", children: parentPath })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
              sizeLabel && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: sizeLabel }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "secondary",
                  className: "text-xs font-medium px-2 py-0.5",
                  children: "Folder"
                }
              )
            ] })
          ] })
        }
      )
    }
  );
}
function ImageResultCard({
  image,
  folderMap,
  index,
  folderOffset,
  onNavigate
}) {
  const containingFolder = folderMap.get(image.folderId);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      "data-ocid": `search.image.item.${index + 1}`,
      initial: { opacity: 0, y: 6 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: (folderOffset + index) * 0.05, duration: 0.2 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: "bg-card border border-border rounded-xl px-4 py-3 shadow-soft hover:shadow-elevated transition-smooth cursor-pointer group",
          onClick: () => onNavigate(image.folderId),
          onKeyDown: (e) => e.key === "Enter" && onNavigate(image.folderId),
          "aria-label": `Open image ${image.name}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            image.url ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: image.url,
                alt: image.name,
                className: "w-10 h-10 object-cover rounded-lg shrink-0 bg-muted border border-border",
                loading: "lazy"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileImage, { className: "w-4 h-4 text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: image.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: [
                containingFolder ? `In "${containingFolder.name}"` : "In a folder",
                " ",
                "· ",
                formatBytes(image.size)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "secondary",
                className: "text-xs font-medium px-2 py-0.5 shrink-0",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FileImage, { className: "w-3 h-3 mr-1" }),
                  "Image"
                ]
              }
            )
          ] })
        }
      )
    }
  );
}
function ResultSectionHeader({
  label,
  count
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-xs text-muted-foreground uppercase tracking-widest", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Badge,
      {
        variant: "secondary",
        className: "text-xs font-semibold h-5 min-w-5 px-1.5 rounded-full",
        children: count
      }
    )
  ] });
}
function LoadingSkeletons() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "search.loading_state", className: "space-y-3", children: [1, 2, 3, 4].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-9 h-9 rounded-lg shrink-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-2/5 rounded" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/3 rounded" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-14 rounded-full shrink-0" })
  ] }, k)) });
}
function SearchPage() {
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery } = useAppStore();
  const [localQuery, setLocalQuery] = reactExports.useState(searchQuery);
  const debouncedQuery = useDebounce(localQuery, 300);
  const { data, isLoading } = useSearch(debouncedQuery);
  const folderMap = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const f of (data == null ? void 0 : data.folders) ?? []) {
      map.set(f.id, f);
    }
    return map;
  }, [data == null ? void 0 : data.folders]);
  const trimmedQuery = debouncedQuery.trim();
  const hasQuery = trimmedQuery.length > 1;
  const hasFolders = ((data == null ? void 0 : data.folders.length) ?? 0) > 0;
  const hasImages = ((data == null ? void 0 : data.images.length) ?? 0) > 0;
  const hasResults = hasFolders || hasImages;
  const noResults = hasQuery && !isLoading && !hasResults;
  const isIdle = !hasQuery;
  function goToFolder(id) {
    navigate({ to: "/folder/$folderId", params: { folderId: id } });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      headerContent: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4 text-muted-foreground shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Search" })
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground tracking-tight mb-1", children: "Search" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-5", children: "Find folders and images across your entire drive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                "data-ocid": "search.search_input",
                placeholder: "Search folders and images…",
                className: "pl-11 pr-4 h-12 rounded-xl bg-card border-border shadow-soft text-base focus-visible:ring-2 focus-visible:ring-primary/40 transition-smooth",
                value: localQuery,
                onChange: (e) => {
                  setLocalQuery(e.target.value);
                  setSearchQuery(e.target.value);
                },
                autoFocus: true
              }
            )
          ] })
        ] }),
        isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeletons, {}),
        isIdle && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            className: "flex flex-col items-center py-20 text-center gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-7 h-7 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-lg text-foreground", children: "Start typing to search your files" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: "Search across all your folders and images — just type a name above." })
            ]
          }
        ),
        noResults && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            "data-ocid": "search.empty_state",
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            className: "flex flex-col items-center py-20 text-center gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SearchX, { className: "w-7 h-7 text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-semibold text-lg text-foreground", children: [
                "No results for “",
                trimmedQuery,
                "”"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: "Try a different keyword or check your spelling." })
            ]
          }
        ),
        hasResults && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
          hasFolders && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ResultSectionHeader,
              {
                label: "Folders",
                count: data.folders.length
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: data.folders.map((folder, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              FolderResultCard,
              {
                folder,
                folderMap,
                index: idx,
                onNavigate: goToFolder
              },
              folder.id
            )) })
          ] }),
          hasImages && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ResultSectionHeader,
              {
                label: "Images",
                count: data.images.length
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: data.images.map((img, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              ImageResultCard,
              {
                image: img,
                folderMap,
                index: idx,
                folderOffset: data.folders.length,
                onNavigate: goToFolder
              },
              img.id
            )) })
          ] })
        ] })
      ] })
    }
  );
}
export {
  SearchPage as default
};
