import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Pencil } from "lucide-react";
import { useEffect, useState } from "react";

interface RenameDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The current name to pre-fill */
  currentName: string;
  /** "folder" or "image" */
  kind: "folder" | "image";
  isPending?: boolean;
  onConfirm: (newName: string) => void;
}

export function RenameDialog({
  open,
  onOpenChange,
  currentName,
  kind,
  isPending,
  onConfirm,
}: RenameDialogProps) {
  const [name, setName] = useState(currentName);

  useEffect(() => {
    if (open) setName(currentName);
  }, [open, currentName]);

  const handleSubmit = () => {
    if (!name.trim() || name.trim() === currentName) return;
    onConfirm(name.trim());
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-ocid="rename.dialog" className="sm:max-w-sm">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
              <Pencil className="w-4 h-4 text-secondary-foreground" />
            </div>
            <DialogTitle>
              Rename {kind === "folder" ? "Folder" : "Image"}
            </DialogTitle>
          </div>
        </DialogHeader>
        <div className="space-y-3 py-1">
          <Label htmlFor="rename-input">New Name</Label>
          <Input
            data-ocid="rename.name.input"
            id="rename-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            autoFocus
            autoComplete="off"
          />
        </div>
        <DialogFooter>
          <Button
            data-ocid="rename.cancel_button"
            variant="ghost"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            data-ocid="rename.save_button"
            onClick={handleSubmit}
            disabled={!name.trim() || name.trim() === currentName || isPending}
          >
            {isPending ? "Saving…" : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
