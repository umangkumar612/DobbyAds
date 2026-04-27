import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { DriveImage } from "@/types";
import { MoreVertical, Pencil, Trash2, ZoomIn } from "lucide-react";
import { motion } from "motion/react";

function formatBytes(n: number): string {
  if (n === 0) return "0 B";
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

interface ImageCardProps {
  image: DriveImage;
  index: number;
  viewMode: "grid" | "list";
  onPreview: (image: DriveImage) => void;
  onRename: (image: DriveImage) => void;
  onDelete: (imageId: string) => void;
}

function ImageActions({
  image,
  index,
  onPreview,
  onRename,
  onDelete,
}: Omit<ImageCardProps, "viewMode">) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          data-ocid={`folder.image.kebab.${index + 1}`}
          variant="ghost"
          size="icon"
          className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-smooth text-muted-foreground shrink-0"
          aria-label="Image options"
          onClick={(e) => e.stopPropagation()}
        >
          <MoreVertical className="w-3.5 h-3.5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-36">
        <DropdownMenuItem
          data-ocid={`folder.image.preview_button.${index + 1}`}
          onClick={(e) => {
            e.stopPropagation();
            onPreview(image);
          }}
          className="gap-2"
        >
          <ZoomIn className="w-3.5 h-3.5" /> Preview
        </DropdownMenuItem>
        <DropdownMenuItem
          data-ocid={`folder.image.rename_button.${index + 1}`}
          onClick={(e) => {
            e.stopPropagation();
            onRename(image);
          }}
          className="gap-2"
        >
          <Pencil className="w-3.5 h-3.5" /> Rename
        </DropdownMenuItem>
        <DropdownMenuItem
          data-ocid={`folder.image.delete_button.${index + 1}`}
          onClick={(e) => {
            e.stopPropagation();
            onDelete(image.id);
          }}
          className="gap-2 text-destructive focus:text-destructive"
        >
          <Trash2 className="w-3.5 h-3.5" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function ImageCard({
  image,
  index,
  viewMode,
  onPreview,
  onRename,
  onDelete,
}: ImageCardProps) {
  const ext = image.name.split(".").pop()?.toUpperCase() ?? "IMG";
  const createdDate = new Date(
    Number(image.createdAt) / 1_000_000,
  ).toLocaleDateString();

  if (viewMode === "list") {
    return (
      <motion.div
        data-ocid={`folder.image.item.${index + 1}`}
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.03 }}
        className="group"
      >
        <Card
          className="bg-card border border-border rounded-lg px-4 py-3 shadow-soft hover:shadow-elevated transition-smooth cursor-pointer flex items-center gap-3"
          onClick={() => onPreview(image)}
        >
          <img
            src={image.url}
            alt={image.name}
            className="w-9 h-9 object-cover rounded-md shrink-0 bg-muted"
            loading="lazy"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              {image.name}
            </p>
          </div>
          <Badge variant="secondary" className="text-xs shrink-0">
            {ext}
          </Badge>
          <span className="text-xs text-muted-foreground shrink-0 hidden md:block">
            {formatBytes(image.size)}
          </span>
          <span className="text-xs text-muted-foreground shrink-0 hidden md:block">
            {createdDate}
          </span>
          <ImageActions
            image={image}
            index={index}
            onPreview={onPreview}
            onRename={onRename}
            onDelete={onDelete}
          />
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      data-ocid={`folder.image.item.${index + 1}`}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.04 }}
      className="group"
    >
      <Card
        className="overflow-hidden rounded-xl border border-border shadow-soft hover:shadow-elevated transition-smooth cursor-pointer"
        onClick={() => onPreview(image)}
      >
        <div className="aspect-square bg-muted/40 relative overflow-hidden">
          <img
            src={image.url}
            alt={image.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-smooth" />
          <div className="absolute top-2 right-2">
            <ImageActions
              image={image}
              index={index}
              onPreview={onPreview}
              onRename={onRename}
              onDelete={onDelete}
            />
          </div>
        </div>
        <div className="px-3 py-2.5">
          <p className="text-xs font-semibold text-foreground truncate">
            {image.name}
          </p>
          <p className="text-xs text-muted-foreground">
            {formatBytes(image.size)}
          </p>
        </div>
      </Card>
    </motion.div>
  );
}
