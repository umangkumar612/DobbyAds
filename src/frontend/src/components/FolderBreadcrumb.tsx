import { Skeleton } from "@/components/ui/skeleton";
import { useFolder } from "@/hooks/use-storage";
import { useNavigate } from "@tanstack/react-router";
import { ChevronRight, HardDrive } from "lucide-react";

interface BreadcrumbItem {
  id: string;
  name: string;
}

interface FolderBreadcrumbProps {
  /** Ancestry from root to current, NOT including current. Built by FolderPage. */
  ancestors: BreadcrumbItem[];
  /** Current folder id */
  currentFolderId: string;
  /** Current folder name */
  currentFolderName?: string;
  isLoading?: boolean;
}

export function FolderBreadcrumb({
  ancestors,
  currentFolderId,
  currentFolderName,
  isLoading,
}: FolderBreadcrumbProps) {
  const navigate = useNavigate();

  return (
    <nav
      className="flex items-center gap-1 text-sm min-w-0"
      aria-label="Breadcrumb"
      data-ocid="folder.breadcrumb"
    >
      <button
        type="button"
        data-ocid="folder.breadcrumb.my_drive"
        className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-smooth shrink-0"
        onClick={() => navigate({ to: "/dashboard" })}
        aria-label="My Drive"
      >
        <HardDrive className="w-4 h-4" />
        <span className="hidden sm:inline text-xs font-medium">My Drive</span>
      </button>

      {ancestors.map((ancestor) => (
        <span key={ancestor.id} className="flex items-center gap-1 min-w-0">
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          <button
            type="button"
            data-ocid={`folder.breadcrumb.ancestor.${ancestor.id}`}
            className="text-muted-foreground hover:text-foreground transition-smooth text-xs truncate max-w-[80px]"
            onClick={() =>
              navigate({
                to: "/folder/$folderId",
                params: { folderId: ancestor.id },
              })
            }
          >
            {ancestor.name}
          </button>
        </span>
      ))}

      <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
      {isLoading ? (
        <Skeleton className="h-4 w-24" />
      ) : (
        <span
          className="font-semibold text-foreground truncate max-w-[120px]"
          data-ocid="folder.breadcrumb.current"
        >
          {currentFolderName ?? currentFolderId}
        </span>
      )}
    </nav>
  );
}
