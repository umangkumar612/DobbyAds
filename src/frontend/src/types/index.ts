import type { Principal } from "@icp-sdk/core/principal";

export type FolderId = string;
export type ImageId = string;
export type Timestamp = bigint;

export interface Folder {
  id: FolderId;
  name: string;
  parentId?: FolderId;
  ownerId: Principal;
  createdAt: Timestamp;
  // Computed on client
  size?: number;
}

export interface DriveImage {
  id: ImageId;
  name: string;
  url: string;
  size: number;
  folderId: FolderId;
  ownerId: Principal;
  createdAt: Timestamp;
}

export interface UserProfile {
  displayName: string;
}

export interface StorageSummary {
  totalFolders: bigint;
  totalImages: bigint;
  totalSize: bigint;
}

export interface SearchResult {
  folders: Folder[];
  images: DriveImage[];
}

export type ViewMode = "grid" | "list";
