import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { FileImage, Loader2 } from "lucide-react";

interface UploadProgressDialogProps {
  open: boolean;
  fileName: string;
  /** 0–100 */
  progress: number;
}

export function UploadProgressDialog({
  open,
  fileName,
  progress,
}: UploadProgressDialogProps) {
  return (
    <Dialog open={open} modal>
      <DialogContent
        data-ocid="upload_progress.dialog"
        className="sm:max-w-sm"
        // Prevent closing mid-upload
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <FileImage className="w-4 h-4 text-primary" />
            </div>
            <DialogTitle>Uploading…</DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-3 py-2">
          <div className="flex items-center gap-2 min-w-0">
            <Loader2 className="w-4 h-4 animate-spin text-primary shrink-0" />
            <p className="text-sm text-foreground truncate" title={fileName}>
              {fileName}
            </p>
          </div>
          <Progress
            data-ocid="upload_progress.progress_bar"
            value={progress}
            className="h-2"
          />
          <p className="text-xs text-muted-foreground text-right">
            {Math.round(progress)}%
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
