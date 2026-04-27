import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Folder } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  Folder as FolderIcon,
  MoreVertical,
  Pencil,
  Trash2,
} from "lucide-react";
import { motion } from "motion/react";

function formatBytes(n: number): string {
  if (n === 0) return "0 B";
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

interface FolderCardProps {
  folder: Folder;
  index: number;
  viewMode: "grid" | "list";
  imageCount?: number;
  onRename: (folder: Folder) => void;
  onDelete: (folderId: string) => void;
}

function FolderActions({
  folder,
  index,
  onRename,
  onDelete,
}: Pick<FolderCardProps, "folder" | "index" | "onRename" | "onDelete">) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          data-ocid={`folder.subfolder.kebab.${index + 1}`}
          variant="ghost"
          size="icon"
          className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-smooth text-muted-foreground shrink-0"
          aria-label="Folder options"
          onClick={(e) => e.stopPropagation()}
        >
          <MoreVertical className="w-3.5 h-3.5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-36">
        <DropdownMenuItem
          data-ocid={`folder.subfolder.rename_button.${index + 1}`}
          onClick={(e) => {
            e.stopPropagation();
            onRename(folder);
          }}
          className="gap-2"
        >
          <Pencil className="w-3.5 h-3.5" /> Rename
        </DropdownMenuItem>
        <DropdownMenuItem
          data-ocid={`folder.subfolder.delete_button.${index + 1}`}
          onClick={(e) => {
            e.stopPropagation();
            onDelete(folder.id);
          }}
          className="gap-2 text-destructive focus:text-destructive"
        >
          <Trash2 className="w-3.5 h-3.5" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function FolderCard({
  folder,
  index,
  viewMode,
  imageCount = 0,
  onRename,
  onDelete,
}: FolderCardProps) {
  const navigate = useNavigate();

  const handleClick = () =>
    navigate({ to: "/folder/$folderId", params: { folderId: folder.id } });

  const createdDate = new Date(
    Number(folder.createdAt) / 1_000_000,
  ).toLocaleDateString();

  const contextActions = (
    <>
      <ContextMenuItem onClick={() => onRename(folder)} className="gap-2">
        <Pencil className="w-3.5 h-3.5" /> Rename
      </ContextMenuItem>
      <ContextMenuItem
        onClick={() => onDelete(folder.id)}
        className="gap-2 text-destructive focus:text-destructive"
      >
        <Trash2 className="w-3.5 h-3.5" /> Delete
      </ContextMenuItem>
    </>
  );

  if (viewMode === "list") {
    return (
      <motion.div
        data-ocid={`folder.subfolder.item.${index + 1}`}
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.03 }}
      >
        <ContextMenu>
          <ContextMenuTrigger>
            <Card
              className="bg-card border border-border rounded-lg px-4 py-3 shadow-soft hover:shadow-elevated transition-smooth cursor-pointer group flex items-center gap-3"
              onClick={handleClick}
            >
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-smooth">
                <FolderIcon className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-foreground truncate">
                  {folder.name}
                </p>
              </div>
              <span className="text-xs text-muted-foreground shrink-0 hidden sm:block">
                Folder
              </span>
              <span className="text-xs text-muted-foreground shrink-0 hidden md:block">
                {folder.size ? formatBytes(folder.size) : "—"}
              </span>
              <span className="text-xs text-muted-foreground shrink-0 hidden md:block">
                {createdDate}
              </span>
              <FolderActions
                folder={folder}
                index={index}
                onRename={onRename}
                onDelete={onDelete}
              />
            </Card>
          </ContextMenuTrigger>
          <ContextMenuContent>{contextActions}</ContextMenuContent>
        </ContextMenu>
      </motion.div>
    );
  }

  return (
    <motion.div
      data-ocid={`folder.subfolder.item.${index + 1}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
    >
      <ContextMenu>
        <ContextMenuTrigger>
          <Card
            className="bg-card border border-border rounded-xl p-4 shadow-soft hover:shadow-elevated transition-smooth cursor-pointer group relative"
            onClick={handleClick}
          >
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-smooth">
                <FolderIcon className="w-5 h-5 text-primary" />
              </div>
              <FolderActions
                folder={folder}
                index={index}
                onRename={onRename}
                onDelete={onDelete}
              />
            </div>
            <p className="font-semibold text-sm text-foreground truncate leading-tight">
              {folder.name}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {imageCount} image{imageCount !== 1 ? "s" : ""}
              {folder.size ? ` · ${formatBytes(folder.size)}` : ""}
            </p>
            <p className="text-xs text-muted-foreground">{createdDate}</p>
          </Card>
        </ContextMenuTrigger>
        <ContextMenuContent>{contextActions}</ContextMenuContent>
      </ContextMenu>
    </motion.div>
  );
}
