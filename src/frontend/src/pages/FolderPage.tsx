import { CreateFolderDialog } from "@/components/CreateFolderDialog";
import { DeleteConfirmDialog } from "@/components/DeleteConfirmDialog";
import { FolderBreadcrumb } from "@/components/FolderBreadcrumb";
import { FolderCard } from "@/components/FolderCard";
import { ImageCard } from "@/components/ImageCard";
import { ImagePreviewModal } from "@/components/ImagePreviewModal";
import { Layout } from "@/components/Layout";
import { RenameDialog } from "@/components/RenameDialog";
import { UploadProgressDialog } from "@/components/UploadProgressDialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAncestors,
  useDeleteFolder,
  useDeleteImage,
  useFolder,
  useFolders,
  useImages,
  useUpdateFolder,
  useUploadImage,
} from "@/hooks/use-storage";
import { useAppStore } from "@/store/app-store";
import type { DriveImage, Folder } from "@/types";
import { useParams } from "@tanstack/react-router";
import {
  Folder as FolderIcon,
  FolderPlus,
  Image as ImageIcon,
  LayoutGrid,
  LayoutList,
  Upload,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useState } from "react";
import { toast } from "sonner";

const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/jpg"];

type RenameTarget =
  | { kind: "folder"; item: Folder }
  | { kind: "image"; item: DriveImage };

export default function FolderPage() {
  const { folderId } = useParams({ from: "/folder/$folderId" });
  const { viewMode, setViewMode } = useAppStore();

  // ── Data ────────────────────────────────────────────────────────────────────
  const { data: folder, isLoading: folderLoading } = useFolder(folderId);
  const { data: subFolders = [], isLoading: subLoading } = useFolders(folderId);
  const { data: ancestors = [] } = useAncestors(folderId);
  const { data: images = [], isLoading: imagesLoading } = useImages(folderId);

  // ── Mutations ───────────────────────────────────────────────────────────────
  const updateFolder = useUpdateFolder();
  const deleteFolder = useDeleteFolder();
  const uploadImage = useUploadImage();
  const deleteImage = useDeleteImage();

  // ── UI State ────────────────────────────────────────────────────────────────
  const [createFolderOpen, setCreateFolderOpen] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadFileName, setUploadFileName] = useState("");
  const [uploadOpen, setUploadOpen] = useState(false);

  const [previewImage, setPreviewImage] = useState<DriveImage | null>(null);

  const [renameTarget, setRenameTarget] = useState<RenameTarget | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{
    kind: "folder" | "image";
    id: string;
    name: string;
  } | null>(null);

  // ── Upload handler ──────────────────────────────────────────────────────────
  const handleUpload = useCallback(
    async (file: File) => {
      if (!ACCEPTED.includes(file.type)) {
        toast.error("Only JPG, PNG, WEBP images are supported");
        return;
      }
      setUploadFileName(file.name);
      setUploadProgress(10);
      setUploadOpen(true);
      try {
        // Simulate progress increments while upload is pending
        const progressInterval = setInterval(() => {
          setUploadProgress((p) => Math.min(p + 15, 85));
        }, 400);
        await uploadImage.mutateAsync({ folderId, name: file.name, file });
        clearInterval(progressInterval);
        setUploadProgress(100);
        setTimeout(() => {
          setUploadOpen(false);
          setUploadProgress(0);
          toast.success(`${file.name} uploaded successfully`);
        }, 500);
      } catch {
        setUploadOpen(false);
        setUploadProgress(0);
        toast.error("Upload failed");
      }
    },
    [folderId, uploadImage],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleUpload(file);
    },
    [handleUpload],
  );

  // ── Rename ──────────────────────────────────────────────────────────────────
  const handleRenameConfirm = async (newName: string) => {
    if (!renameTarget) return;
    try {
      if (renameTarget.kind === "folder") {
        await updateFolder.mutateAsync({
          id: renameTarget.item.id,
          name: newName,
        });
        toast.success("Folder renamed");
      } else {
        // Image rename not in backend yet — show informative toast
        toast.info("Image rename is not yet supported by the backend");
      }
      setRenameTarget(null);
    } catch {
      toast.error("Rename failed");
    }
  };

  // ── Delete ──────────────────────────────────────────────────────────────────
  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      if (deleteTarget.kind === "folder") {
        await deleteFolder.mutateAsync(deleteTarget.id);
        toast.success("Folder deleted");
      } else {
        await deleteImage.mutateAsync(deleteTarget.id);
        toast.success("Image deleted");
      }
      setDeleteTarget(null);
    } catch {
      toast.error("Delete failed");
    }
  };

  const isEmpty =
    !subLoading &&
    !imagesLoading &&
    subFolders.length === 0 &&
    images.length === 0;

  return (
    <Layout
      headerContent={
        <div className="flex items-center justify-between w-full gap-2">
          <FolderBreadcrumb
            ancestors={ancestors}
            currentFolderId={folderId}
            currentFolderName={folder?.name}
            isLoading={folderLoading}
          />

          {/* Toolbar */}
          <div className="flex items-center gap-1.5 shrink-0">
            <Button
              data-ocid="folder.view_grid_toggle"
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
            >
              <LayoutGrid className="w-4 h-4" />
            </Button>
            <Button
              data-ocid="folder.view_list_toggle"
              variant={viewMode === "list" ? "default" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode("list")}
              aria-label="List view"
            >
              <LayoutList className="w-4 h-4" />
            </Button>
            <Button
              data-ocid="folder.create_subfolder_button"
              variant="outline"
              size="sm"
              className="gap-1.5 hidden sm:flex"
              onClick={() => setCreateFolderOpen(true)}
            >
              <FolderPlus className="w-4 h-4" />
              New Folder
            </Button>
            <label
              data-ocid="folder.upload_button"
              className="cursor-pointer"
              aria-label="Upload image"
            >
              <Button
                size="sm"
                className="gap-1.5 pointer-events-none"
                disabled={uploadImage.isPending}
                asChild={false}
              >
                <Upload className="w-4 h-4" />
                <span className="hidden sm:inline">Upload</span>
              </Button>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleUpload(file);
                  e.target.value = "";
                }}
              />
            </label>
          </div>
        </div>
      }
    >
      {/* DnD container */}
      <div
        data-ocid="folder.dropzone"
        className="max-w-5xl mx-auto space-y-8"
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node))
            setDragging(false);
        }}
        onDrop={handleDrop}
      >
        {/* Folder title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <FolderIcon className="w-5 h-5 text-primary" />
          </div>
          <div>
            {folderLoading ? (
              <Skeleton className="h-7 w-40 mb-1" />
            ) : (
              <h1 className="font-display font-bold text-2xl text-foreground tracking-tight">
                {folder?.name ?? "Folder"}
              </h1>
            )}
            <p className="text-xs text-muted-foreground">
              {subFolders.length} folder{subFolders.length !== 1 ? "s" : ""} ·{" "}
              {images.length} image{images.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {/* Drag overlay hint */}
        <div
          className={`rounded-xl border-2 border-dashed p-6 text-center transition-smooth ${
            dragging
              ? "border-primary bg-primary/5 scale-[1.01]"
              : "border-border bg-muted/20 hover:border-primary/40 hover:bg-muted/30"
          }`}
        >
          <Upload
            className={`w-7 h-7 mx-auto mb-2 transition-smooth ${
              dragging ? "text-primary" : "text-muted-foreground"
            }`}
          />
          <p className="text-sm text-muted-foreground">
            {dragging
              ? "Drop to upload"
              : "Drag & drop images here, or use the Upload button above"}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            JPG, PNG, WEBP supported
          </p>
        </div>

        {/* Empty state */}
        {isEmpty && (
          <motion.div
            data-ocid="folder.empty_state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 rounded-xl border border-dashed border-border bg-muted/20"
          >
            <FolderIcon className="w-12 h-12 text-muted-foreground mb-4" />
            <p className="font-semibold text-foreground mb-1">
              This folder is empty
            </p>
            <p className="text-sm text-muted-foreground mb-5">
              Create a subfolder or upload images to get started
            </p>
            <div className="flex items-center gap-2">
              <Button
                data-ocid="folder.empty_state.create_button"
                variant="outline"
                size="sm"
                onClick={() => setCreateFolderOpen(true)}
              >
                <FolderPlus className="w-4 h-4 mr-1.5" />
                New Folder
              </Button>
              <label
                className="cursor-pointer"
                data-ocid="folder.empty_state.upload_button"
              >
                <Button size="sm" className="pointer-events-none">
                  <Upload className="w-4 h-4 mr-1.5" />
                  Upload Image
                </Button>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleUpload(file);
                    e.target.value = "";
                  }}
                />
              </label>
            </div>
          </motion.div>
        )}

        {/* Subfolders section */}
        {(subLoading || subFolders.length > 0) && (
          <section>
            <h2 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">
              Folders
            </h2>
            {subLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {[1, 2, 3].map((k) => (
                  <Skeleton key={k} className="h-24 rounded-xl" />
                ))}
              </div>
            ) : (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-2 sm:grid-cols-3 gap-4"
                    : "space-y-2"
                }
              >
                {subFolders.map((sf, idx) => (
                  <FolderCard
                    key={sf.id}
                    folder={sf}
                    index={idx}
                    viewMode={viewMode}
                    onRename={(f) =>
                      setRenameTarget({ kind: "folder", item: f })
                    }
                    onDelete={(id) =>
                      setDeleteTarget({ kind: "folder", id, name: sf.name })
                    }
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Images section */}
        {(imagesLoading || images.length > 0) && (
          <section>
            <h2 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">
              Images
            </h2>
            {imagesLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((k) => (
                  <Skeleton key={k} className="aspect-square rounded-xl" />
                ))}
              </div>
            ) : (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
                    : "space-y-2"
                }
              >
                {images.map((img, idx) => (
                  <ImageCard
                    key={img.id}
                    image={img}
                    index={idx}
                    viewMode={viewMode}
                    onPreview={setPreviewImage}
                    onRename={(i) =>
                      setRenameTarget({ kind: "image", item: i })
                    }
                    onDelete={(id) =>
                      setDeleteTarget({ kind: "image", id, name: img.name })
                    }
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* No images but has folders — show subtle empty images hint */}
        {!imagesLoading && images.length === 0 && subFolders.length > 0 && (
          <div
            data-ocid="folder.images.empty_state"
            className="flex flex-col items-center justify-center py-10 rounded-xl border border-dashed border-border bg-muted/20"
          >
            <ImageIcon className="w-8 h-8 text-muted-foreground mb-2" />
            <p className="text-sm font-medium text-foreground mb-0.5">
              No images yet
            </p>
            <p className="text-xs text-muted-foreground">
              Upload images to this folder
            </p>
          </div>
        )}
      </div>

      {/* ── Dialogs ──────────────────────────────────────────────────────────── */}
      <CreateFolderDialog
        open={createFolderOpen}
        onOpenChange={setCreateFolderOpen}
        parentId={folderId}
      />

      <RenameDialog
        open={!!renameTarget}
        onOpenChange={(o) => !o && setRenameTarget(null)}
        currentName={renameTarget?.item.name ?? ""}
        kind={renameTarget?.kind ?? "folder"}
        isPending={updateFolder.isPending}
        onConfirm={handleRenameConfirm}
      />

      <DeleteConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
        kind={deleteTarget?.kind ?? "folder"}
        name={deleteTarget?.name}
        isPending={deleteFolder.isPending || deleteImage.isPending}
        onConfirm={handleDeleteConfirm}
      />

      <ImagePreviewModal
        image={previewImage}
        onClose={() => setPreviewImage(null)}
      />

      <UploadProgressDialog
        open={uploadOpen}
        fileName={uploadFileName}
        progress={uploadProgress}
      />
    </Layout>
  );
}
