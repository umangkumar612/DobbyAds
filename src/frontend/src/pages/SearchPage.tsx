import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useDebounce } from "@/hooks/use-debounce";
import { useSearch } from "@/hooks/use-storage";
import { useAppStore } from "@/store/app-store";
import type { DriveImage, Folder } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { FileImage, FolderOpen, Search, SearchX } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

// ─── Helpers ───────────────────────────────────────────────────────────────────

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024)
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

/** Build a breadcrumb path string from the folder list */
function buildParentPath(
  folder: Folder,
  folderMap: Map<string, Folder>,
): string {
  const segments: string[] = [];
  let current: Folder | undefined = folderMap.get(folder.parentId ?? "");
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

// ─── Sub-components ────────────────────────────────────────────────────────────

function FolderResultCard({
  folder,
  folderMap,
  index,
  onNavigate,
}: {
  folder: Folder;
  folderMap: Map<string, Folder>;
  index: number;
  onNavigate: (id: string) => void;
}) {
  const parentPath = buildParentPath(folder, folderMap);
  const sizeLabel = folder.size != null ? formatBytes(folder.size) : null;

  return (
    <motion.div
      data-ocid={`search.folder.item.${index + 1}`}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.2 }}
    >
      <Card
        className="bg-card border border-border rounded-xl px-4 py-3 shadow-soft hover:shadow-elevated transition-smooth cursor-pointer group"
        onClick={() => onNavigate(folder.id)}
        onKeyDown={(e) => e.key === "Enter" && onNavigate(folder.id)}
        aria-label={`Open folder ${folder.name}`}
      >
        <div className="flex items-center gap-3">
          {/* Icon */}
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors duration-200">
            <FolderOpen className="w-4 h-4 text-primary" />
          </div>

          {/* Text */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">
              {folder.name}
            </p>
            {parentPath && (
              <p className="text-xs text-muted-foreground truncate mt-0.5">
                {parentPath}
              </p>
            )}
          </div>

          {/* Meta */}
          <div className="flex items-center gap-2 shrink-0">
            {sizeLabel && (
              <span className="text-xs text-muted-foreground">{sizeLabel}</span>
            )}
            <Badge
              variant="secondary"
              className="text-xs font-medium px-2 py-0.5"
            >
              Folder
            </Badge>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

function ImageResultCard({
  image,
  folderMap,
  index,
  folderOffset,
  onNavigate,
}: {
  image: DriveImage;
  folderMap: Map<string, Folder>;
  index: number;
  folderOffset: number;
  onNavigate: (folderId: string) => void;
}) {
  const containingFolder = folderMap.get(image.folderId);

  return (
    <motion.div
      data-ocid={`search.image.item.${index + 1}`}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: (folderOffset + index) * 0.05, duration: 0.2 }}
    >
      <Card
        className="bg-card border border-border rounded-xl px-4 py-3 shadow-soft hover:shadow-elevated transition-smooth cursor-pointer group"
        onClick={() => onNavigate(image.folderId)}
        onKeyDown={(e) => e.key === "Enter" && onNavigate(image.folderId)}
        aria-label={`Open image ${image.name}`}
      >
        <div className="flex items-center gap-3">
          {/* Thumbnail or icon */}
          {image.url ? (
            <img
              src={image.url}
              alt={image.name}
              className="w-10 h-10 object-cover rounded-lg shrink-0 bg-muted border border-border"
              loading="lazy"
            />
          ) : (
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
              <FileImage className="w-4 h-4 text-accent" />
            </div>
          )}

          {/* Text */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">
              {image.name}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5 truncate">
              {containingFolder
                ? `In "${containingFolder.name}"`
                : "In a folder"}{" "}
              · {formatBytes(image.size)}
            </p>
          </div>

          {/* Badge */}
          <Badge
            variant="secondary"
            className="text-xs font-medium px-2 py-0.5 shrink-0"
          >
            <FileImage className="w-3 h-3 mr-1" />
            Image
          </Badge>
        </div>
      </Card>
    </motion.div>
  );
}

function ResultSectionHeader({
  label,
  count,
}: {
  label: string;
  count: number;
}) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <h2 className="font-display font-semibold text-xs text-muted-foreground uppercase tracking-widest">
        {label}
      </h2>
      <Badge
        variant="secondary"
        className="text-xs font-semibold h-5 min-w-5 px-1.5 rounded-full"
      >
        {count}
      </Badge>
    </div>
  );
}

function LoadingSkeletons() {
  return (
    <div data-ocid="search.loading_state" className="space-y-3">
      {[1, 2, 3, 4].map((k) => (
        <div key={k} className="flex items-center gap-3 px-4 py-3">
          <Skeleton className="w-9 h-9 rounded-lg shrink-0" />
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-3.5 w-2/5 rounded" />
            <Skeleton className="h-3 w-1/3 rounded" />
          </div>
          <Skeleton className="h-5 w-14 rounded-full shrink-0" />
        </div>
      ))}
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function SearchPage() {
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery } = useAppStore();
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const debouncedQuery = useDebounce(localQuery, 300);

  const { data, isLoading } = useSearch(debouncedQuery);

  // Build a map for quick parent-folder and containing-folder lookups
  const folderMap = useMemo<Map<string, Folder>>(() => {
    const map = new Map<string, Folder>();
    for (const f of data?.folders ?? []) {
      map.set(f.id, f);
    }
    return map;
  }, [data?.folders]);

  const trimmedQuery = debouncedQuery.trim();
  const hasQuery = trimmedQuery.length > 1;
  const hasFolders = (data?.folders.length ?? 0) > 0;
  const hasImages = (data?.images.length ?? 0) > 0;
  const hasResults = hasFolders || hasImages;
  const noResults = hasQuery && !isLoading && !hasResults;
  const isIdle = !hasQuery;

  function goToFolder(id: string) {
    navigate({ to: "/folder/$folderId", params: { folderId: id } });
  }

  return (
    <Layout
      headerContent={
        <div className="flex items-center gap-2 text-sm">
          <Search className="w-4 h-4 text-muted-foreground shrink-0" />
          <span className="font-semibold text-foreground">Search</span>
        </div>
      }
    >
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Page title + search input */}
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground tracking-tight mb-1">
            Search
          </h1>
          <p className="text-sm text-muted-foreground mb-5">
            Find folders and images across your entire drive
          </p>

          {/* Large search input */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
            <Input
              data-ocid="search.search_input"
              placeholder="Search folders and images…"
              className="pl-11 pr-4 h-12 rounded-xl bg-card border-border shadow-soft text-base focus-visible:ring-2 focus-visible:ring-primary/40 transition-smooth"
              value={localQuery}
              onChange={(e) => {
                setLocalQuery(e.target.value);
                setSearchQuery(e.target.value);
              }}
              autoFocus
            />
          </div>
        </div>

        {/* Loading skeletons */}
        {isLoading && <LoadingSkeletons />}

        {/* Idle state */}
        {isIdle && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center py-20 text-center gap-3"
          >
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-2">
              <Search className="w-7 h-7 text-primary" />
            </div>
            <p className="font-display font-semibold text-lg text-foreground">
              Start typing to search your files
            </p>
            <p className="text-sm text-muted-foreground max-w-xs">
              Search across all your folders and images — just type a name
              above.
            </p>
          </motion.div>
        )}

        {/* No results state */}
        {noResults && (
          <motion.div
            data-ocid="search.empty_state"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center py-20 text-center gap-3"
          >
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-2">
              <SearchX className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="font-display font-semibold text-lg text-foreground">
              No results for &ldquo;{trimmedQuery}&rdquo;
            </p>
            <p className="text-sm text-muted-foreground max-w-xs">
              Try a different keyword or check your spelling.
            </p>
          </motion.div>
        )}

        {/* Results */}
        {hasResults && !isLoading && (
          <div className="space-y-8">
            {/* Folders section */}
            {hasFolders && (
              <section>
                <ResultSectionHeader
                  label="Folders"
                  count={data!.folders.length}
                />
                <div className="space-y-2">
                  {data!.folders.map((folder, idx) => (
                    <FolderResultCard
                      key={folder.id}
                      folder={folder}
                      folderMap={folderMap}
                      index={idx}
                      onNavigate={goToFolder}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Images section */}
            {hasImages && (
              <section>
                <ResultSectionHeader
                  label="Images"
                  count={data!.images.length}
                />
                <div className="space-y-2">
                  {data!.images.map((img, idx) => (
                    <ImageResultCard
                      key={img.id}
                      image={img}
                      folderMap={folderMap}
                      index={idx}
                      folderOffset={data!.folders.length}
                      onNavigate={goToFolder}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
