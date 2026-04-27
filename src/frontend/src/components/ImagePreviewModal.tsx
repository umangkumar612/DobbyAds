import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import type { DriveImage } from "@/types";
import { Download, X } from "lucide-react";

function formatBytes(n: number): string {
  if (n === 0) return "0 B";
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

interface ImagePreviewModalProps {
  image: DriveImage | null;
  onClose: () => void;
}

export function ImagePreviewModal({ image, onClose }: ImagePreviewModalProps) {
  if (!image) return null;

  const ext = image.name.split(".").pop()?.toUpperCase() ?? "IMG";
  const createdDate = new Date(
    Number(image.createdAt) / 1_000_000,
  ).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = image.url;
    link.download = image.name;
    link.target = "_blank";
    link.click();
  };

  return (
    <Dialog open={!!image} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        data-ocid="image_preview.dialog"
        className="sm:max-w-2xl p-0 overflow-hidden"
      >
        {/* Custom close */}
        <Button
          data-ocid="image_preview.close_button"
          variant="ghost"
          size="icon"
          className="absolute right-3 top-3 z-10 h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm"
          onClick={onClose}
          aria-label="Close preview"
        >
          <X className="w-4 h-4" />
        </Button>

        {/* Image */}
        <div className="bg-muted/30 flex items-center justify-center min-h-[280px] max-h-[60vh] overflow-hidden">
          <img
            src={image.url}
            alt={image.name}
            className="max-w-full max-h-[60vh] object-contain"
          />
        </div>

        {/* Meta panel */}
        <div className="p-5">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold truncate pr-6">
              {image.name}
            </DialogTitle>
          </DialogHeader>
          <Separator className="my-3" />
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div>
              <p className="text-xs text-muted-foreground mb-0.5">Type</p>
              <Badge variant="secondary" className="text-xs">
                {ext}
              </Badge>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-0.5">Size</p>
              <p className="font-medium text-foreground">
                {formatBytes(image.size)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-0.5">Uploaded</p>
              <p className="font-medium text-foreground">{createdDate}</p>
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <Button
              data-ocid="image_preview.download_button"
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={handleDownload}
            >
              <Download className="w-4 h-4" /> Download
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
