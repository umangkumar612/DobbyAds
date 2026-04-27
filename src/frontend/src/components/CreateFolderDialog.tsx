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
import { useCreateFolder } from "@/hooks/use-storage";
import { FolderPlus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface CreateFolderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  parentId?: string;
  onCreated?: () => void;
}

export function CreateFolderDialog({
  open,
  onOpenChange,
  parentId,
  onCreated,
}: CreateFolderDialogProps) {
  const [name, setName] = useState("");
  const createFolder = useCreateFolder();

  const handleSubmit = async () => {
    if (!name.trim()) return;
    try {
      await createFolder.mutateAsync({ name: name.trim(), parentId });
      toast.success(`Folder "${name}" created`);
      setName("");
      onOpenChange(false);
      onCreated?.();
    } catch {
      toast.error("Failed to create folder");
    }
  };

  const handleOpenChange = (val: boolean) => {
    if (!val) setName("");
    onOpenChange(val);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent data-ocid="create_folder.dialog" className="sm:max-w-sm">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <FolderPlus className="w-4 h-4 text-primary" />
            </div>
            <DialogTitle>Create New Folder</DialogTitle>
          </div>
        </DialogHeader>
        <div className="space-y-3 py-1">
          <Label htmlFor="new-folder-name">Folder Name</Label>
          <Input
            data-ocid="create_folder.name.input"
            id="new-folder-name"
            placeholder="e.g. Campaign Assets"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            autoFocus
          />
          {parentId && (
            <p className="text-xs text-muted-foreground">
              This folder will be created inside the current folder.
            </p>
          )}
        </div>
        <DialogFooter>
          <Button
            data-ocid="create_folder.cancel_button"
            variant="ghost"
            onClick={() => handleOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            data-ocid="create_folder.submit_button"
            onClick={handleSubmit}
            disabled={!name.trim() || createFolder.isPending}
          >
            {createFolder.isPending ? "Creating…" : "Create Folder"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
