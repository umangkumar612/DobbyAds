import { Layout } from "@/components/Layout";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import {
  useCreateFolder,
  useFolders,
  useImages,
  useStorageSummary,
} from "@/hooks/use-storage";
import { useProfile } from "@/hooks/use-storage";
import { useAppStore } from "@/store/app-store";
import type { DriveImage, Folder } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  CalendarDays,
  Database,
  FolderOpen,
  FolderPlus,
  HardDrive,
  ImageIcon,
  LayoutGrid,
  List,
  Plus,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Constants ─────────────────────────────────────────────────────────────────

const QUOTA_BYTES = 1_073_741_824; // 1 GB

// ─── Helpers ───────────────────────────────────────────────────────────────────

function formatBytes(n: bigint | number): string {
  const v = typeof n === "bigint" ? Number(n) : n;
  if (v === 0) return "0 B";
  if (v < 1_048_576) return `${(v / 1024).toFixed(1)} KB`;
  if (v < 1_073_741_824) return `${(v / 1_048_576).toFixed(1)} MB`;
  return `${(v / 1_073_741_824).toFixed(2)} GB`;
}

function getInitials(name: string): string {
  return (
    name
      .split(/\s+/)
      .map((w) => w[0] ?? "")
      .slice(0, 2)
      .join("")
      .toUpperCase() || "U"
  );
}

// ─── Stat Card ─────────────────────────────────────────────────────────────────

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  loading?: boolean;
}

function StatCard({ label, value, icon, loading }: StatCardProps) {
  return (
    <Card className="border-border shadow-soft">
      <CardContent className="flex items-center gap-4 p-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-0.5">
            {label}
          </p>
          {loading ? (
            <Skeleton className="h-6 w-16" />
          ) : (
            <p className="text-xl font-bold text-foreground font-display">
              {value}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Folder Card ───────────────────────────────────────────────────────────────

interface FolderCardProps {
  folder: Folder;
  onClick: () => void;
}

function FolderCard({ folder, onClick }: FolderCardProps) {
  return (
    <button
      type="button"
      data-ocid="dashboard.folder_card"
      onClick={onClick}
      className="group w-full text-left rounded-xl border border-border bg-card p-4 shadow-soft hover:shadow-elevated hover:border-primary/30 transition-smooth cursor-pointer"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-smooth flex-shrink-0">
          <FolderOpen className="h-5 w-5 text-primary" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-medium text-foreground truncate text-sm">
            {folder.name}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {new Date(
              Number(folder.createdAt) / 1_000_000,
            ).toLocaleDateString()}
          </p>
          {folder.size !== undefined && (
            <p className="text-xs text-muted-foreground">
              {formatBytes(folder.size)}
            </p>
          )}
        </div>
      </div>
    </button>
  );
}

// ─── Image Thumbnail Card ──────────────────────────────────────────────────────

function ImageThumbCard({ image }: { image: DriveImage }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      data-ocid="dashboard.image_card"
      className="rounded-xl border border-border bg-card overflow-hidden shadow-soft hover:shadow-elevated transition-smooth"
    >
      <div className="aspect-square bg-muted flex items-center justify-center overflow-hidden">
        {image.url && !imgError ? (
          <img
            src={image.url}
            alt={image.name}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <ImageIcon className="h-8 w-8 text-muted-foreground/50" />
        )}
      </div>
      <div className="p-3">
        <p className="text-xs font-medium text-foreground truncate">
          {image.name}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          {formatBytes(image.size)}
        </p>
      </div>
    </div>
  );
}

// ─── Empty State ───────────────────────────────────────────────────────────────

function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div
      data-ocid="dashboard.empty_state"
      className="flex flex-col items-center justify-center py-10 px-4 text-center rounded-xl border border-dashed border-border bg-muted/20"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground mb-3">
        {icon}
      </div>
      <p className="font-semibold text-sm text-foreground">{title}</p>
      <p className="text-xs text-muted-foreground mt-1 max-w-xs">
        {description}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

// ─── Create Folder Dialog ──────────────────────────────────────────────────────

interface CreateFolderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function CreateFolderDialog({ open, onOpenChange }: CreateFolderDialogProps) {
  const [name, setName] = useState("");
  const createFolder = useCreateFolder();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    try {
      await createFolder.mutateAsync({ name: trimmed });
      toast.success(`Folder "${trimmed}" created`);
      setName("");
      onOpenChange(false);
    } catch {
      toast.error("Failed to create folder");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-ocid="dashboard.create_folder.dialog"
        className="sm:max-w-md"
      >
        <DialogHeader>
          <DialogTitle className="font-display">Create New Folder</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-1">
          <div className="space-y-2">
            <Label htmlFor="folder-name">Folder Name</Label>
            <Input
              id="folder-name"
              data-ocid="dashboard.create_folder.input"
              placeholder="e.g. Marketing Assets"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit(e)}
              autoFocus
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              data-ocid="dashboard.create_folder.cancel_button"
              onClick={() => {
                setName("");
                onOpenChange(false);
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              data-ocid="dashboard.create_folder.submit_button"
              disabled={!name.trim() || createFolder.isPending}
            >
              {createFolder.isPending ? "Creating…" : "Create Folder"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Dashboard Page ────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const navigate = useNavigate();
  const { principalId } = useAuth();
  const { viewMode, setViewMode } = useAppStore();
  const { data: profile } = useProfile();
  const [createFolderOpen, setCreateFolderOpen] = useState(false);

  const { data: summary, isLoading: summaryLoading } = useStorageSummary();
  const { data: folders, isLoading: foldersLoading } = useFolders(null);

  // Grab recent images from the first folder for the "Recent Images" section
  const firstFolderId = folders && folders.length > 0 ? folders[0].id : null;
  const { data: firstFolderImages, isLoading: imagesLoading } =
    useImages(firstFolderId);

  const allFolders = folders ?? [];
  const recentFolders = allFolders.slice(0, 4);
  const recentImages = (firstFolderImages ?? []).slice(0, 4);

  const usedBytes = Number(summary?.totalSize ?? 0n);
  const usedPct = Math.min((usedBytes / QUOTA_BYTES) * 100, 100);

  const displayName =
    profile?.displayName ??
    (principalId
      ? `${principalId.slice(0, 5)}…${principalId.slice(-3)}`
      : "User");
  const initials = getInitials(displayName);

  const headerContent = (
    <div className="flex items-center justify-between w-full">
      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <HardDrive className="w-4 h-4" />
        <span className="font-medium text-foreground">My Drive</span>
      </div>
      <div className="flex items-center gap-2">
        <Button
          data-ocid="dashboard.view_grid_toggle"
          variant={viewMode === "grid" ? "default" : "ghost"}
          size="icon"
          className="h-8 w-8"
          onClick={() => setViewMode("grid")}
          aria-label="Grid view"
        >
          <LayoutGrid className="w-4 h-4" />
        </Button>
        <Button
          data-ocid="dashboard.view_list_toggle"
          variant={viewMode === "list" ? "default" : "ghost"}
          size="icon"
          className="h-8 w-8"
          onClick={() => setViewMode("list")}
          aria-label="List view"
        >
          <List className="w-4 h-4" />
        </Button>
        <Button
          data-ocid="dashboard.new_folder_button"
          size="sm"
          className="gap-1.5"
          onClick={() => setCreateFolderOpen(true)}
        >
          <Plus className="w-4 h-4" />
          New Folder
        </Button>
      </div>
    </div>
  );

  return (
    <Layout headerContent={headerContent}>
      <div className="max-w-5xl mx-auto space-y-8">
        {/* ── Welcome Card ──────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card
            data-ocid="dashboard.welcome_card"
            className="border-border shadow-soft overflow-hidden"
          >
            <CardContent className="p-6">
              <div className="flex items-center gap-4 flex-wrap sm:flex-nowrap">
                <Avatar className="h-14 w-14 border-2 border-primary/20 flex-shrink-0">
                  <AvatarFallback className="bg-primary/10 text-primary font-bold text-lg font-display">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <h1 className="text-xl font-bold text-foreground font-display truncate">
                    Welcome back,{" "}
                    <span className="text-primary">{displayName}</span> 👋
                  </h1>
                  <div className="flex items-center gap-2 mt-1 text-muted-foreground text-xs flex-wrap">
                    <CalendarDays className="h-3.5 w-3.5 flex-shrink-0" />
                    <span>Account created 2025</span>
                    <Badge variant="secondary" className="text-xs">
                      Free Plan · 1 GB quota
                    </Badge>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  data-ocid="dashboard.welcome_new_folder_button"
                  onClick={() => setCreateFolderOpen(true)}
                  className="hidden sm:flex gap-1.5 flex-shrink-0"
                >
                  <FolderPlus className="h-4 w-4" />
                  New Folder
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* ── Stats Row ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          data-ocid="dashboard.stats_row"
        >
          <StatCard
            label="Total Folders"
            value={String(Number(summary?.totalFolders ?? 0n))}
            icon={<FolderOpen className="h-5 w-5" />}
            loading={summaryLoading}
          />
          <StatCard
            label="Total Images"
            value={String(Number(summary?.totalImages ?? 0n))}
            icon={<ImageIcon className="h-5 w-5" />}
            loading={summaryLoading}
          />
          <StatCard
            label="Storage Used"
            value={formatBytes(usedBytes)}
            icon={<Database className="h-5 w-5" />}
            loading={summaryLoading}
          />
        </motion.div>

        {/* ── Storage Progress Card ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.14 }}
        >
          <Card
            data-ocid="dashboard.storage_card"
            className="border-border shadow-soft"
          >
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-semibold text-foreground font-display">
                  Storage Usage
                </CardTitle>
                {summaryLoading ? (
                  <Skeleton className="h-4 w-36" />
                ) : (
                  <span className="text-xs text-muted-foreground">
                    {formatBytes(usedBytes)} used of {formatBytes(QUOTA_BYTES)}
                  </span>
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-1">
              {summaryLoading ? (
                <Skeleton className="h-3 w-full rounded-full" />
              ) : (
                <Progress
                  value={usedPct}
                  data-ocid="dashboard.storage_progress"
                  className="h-3 rounded-full"
                />
              )}
              <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                <span>{usedPct.toFixed(1)}% used</span>
                <span>{(100 - usedPct).toFixed(1)}% free</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* ── Recent Folders ────────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          data-ocid="dashboard.recent_folders_section"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-foreground font-display">
              Recent Folders
            </h2>
            {allFolders.length > 4 && (
              <span className="text-xs text-muted-foreground">
                {allFolders.length} total
              </span>
            )}
          </div>

          {foldersLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-20 rounded-xl" />
              ))}
            </div>
          ) : recentFolders.length === 0 ? (
            <EmptyState
              icon={<FolderOpen className="h-7 w-7" />}
              title="No folders yet"
              description="Create your first folder to start organising your files."
              action={
                <Button
                  size="sm"
                  data-ocid="dashboard.folders.empty_create_button"
                  onClick={() => setCreateFolderOpen(true)}
                >
                  <FolderPlus className="w-4 h-4 mr-1.5" />
                  Create Folder
                </Button>
              }
            />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {recentFolders.map((folder, index) => (
                <motion.div
                  key={folder.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25, delay: index * 0.05 }}
                  data-ocid={`dashboard.folder.item.${index + 1}`}
                >
                  <FolderCard
                    folder={folder}
                    onClick={() =>
                      navigate({
                        to: "/folder/$folderId",
                        params: { folderId: folder.id },
                      })
                    }
                  />
                </motion.div>
              ))}
            </div>
          )}
        </motion.section>

        {/* ── Recent Images ──────────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.26 }}
          data-ocid="dashboard.recent_images_section"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-foreground font-display">
              Recent Images
            </h2>
          </div>

          {imagesLoading && firstFolderId ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="aspect-square rounded-xl" />
              ))}
            </div>
          ) : recentImages.length === 0 ? (
            <EmptyState
              icon={<ImageIcon className="h-7 w-7" />}
              title="No images uploaded"
              description="Open a folder and upload your first image to see it here."
            />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {recentImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25, delay: index * 0.05 }}
                  data-ocid={`dashboard.image.item.${index + 1}`}
                >
                  <ImageThumbCard image={image} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.section>
      </div>

      {/* ── Create Folder Dialog ────────────────────────────────── */}
      <CreateFolderDialog
        open={createFolderOpen}
        onOpenChange={setCreateFolderOpen}
      />
    </Layout>
  );
}
