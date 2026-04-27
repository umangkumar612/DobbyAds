import { createActor } from "@/backend";
import type {
  DriveImage,
  Folder,
  FolderId,
  SearchResult,
  StorageSummary,
  UserProfile,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// Typed actor helper — backend methods are cast since bindgen hasn't run yet
type TypedActor = {
  getStorageSummary: () => Promise<StorageSummary>;
  getFolders: (parentId: [] | [FolderId]) => Promise<Folder[]>;
  getFolder: (id: FolderId) => Promise<[] | [Folder]>;
  createFolder: (name: string, parentId: [] | [FolderId]) => Promise<Folder>;
  updateFolder: (id: FolderId, name: string) => Promise<Folder>;
  deleteFolder: (id: FolderId) => Promise<void>;
  getImages: (folderId: FolderId) => Promise<DriveImage[]>;
  uploadImage: (
    folderId: FolderId,
    name: string,
    data: Uint8Array,
  ) => Promise<DriveImage>;
  deleteImage: (id: string) => Promise<void>;
  getCallerUserProfile: () => Promise<[] | [UserProfile]>;
  saveCallerUserProfile: (profile: UserProfile) => Promise<void>;
  searchContent: (query: string) => Promise<SearchResult>;
};

// ─── Storage Summary ───────────────────────────────────────────────────────────

export function useStorageSummary() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const typedActor = actor as unknown as TypedActor | null;

  return useQuery<StorageSummary>({
    queryKey: ["storageSummary"],
    queryFn: async () => {
      if (!typedActor)
        return { totalFolders: 0n, totalImages: 0n, totalSize: 0n };
      return typedActor.getStorageSummary();
    },
    enabled: !!typedActor && !actorFetching,
  });
}

// ─── Folders ───────────────────────────────────────────────────────────────────

export function useFolders(parentId?: string | null) {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const typedActor = actor as unknown as TypedActor | null;

  return useQuery<Folder[]>({
    queryKey: ["folders", parentId ?? "root"],
    queryFn: async () => {
      if (!typedActor) return [];
      return typedActor.getFolders(parentId ? [parentId] : []);
    },
    enabled: !!typedActor && !actorFetching,
  });
}

export function useFolder(folderId: string | null) {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const typedActor = actor as unknown as TypedActor | null;

  return useQuery<Folder | null>({
    queryKey: ["folder", folderId],
    queryFn: async (): Promise<Folder | null> => {
      if (!typedActor || !folderId) return null;
      const result = await typedActor.getFolder(folderId);
      return result.length > 0 ? (result[0] ?? null) : null;
    },
    enabled: !!typedActor && !actorFetching && !!folderId,
  });
}

export function useCreateFolder() {
  const { actor } = useActor(createActor);
  const typedActor = actor as unknown as TypedActor | null;
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      name,
      parentId,
    }: { name: string; parentId?: string }) => {
      if (!typedActor) throw new Error("Actor not available");
      return typedActor.createFolder(name, parentId ? [parentId] : []);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["folders"] });
      queryClient.invalidateQueries({ queryKey: ["storageSummary"] });
    },
  });
}

export function useUpdateFolder() {
  const { actor } = useActor(createActor);
  const typedActor = actor as unknown as TypedActor | null;
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, name }: { id: string; name: string }) => {
      if (!typedActor) throw new Error("Actor not available");
      return typedActor.updateFolder(id, name);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["folders"] });
      queryClient.invalidateQueries({ queryKey: ["folder"] });
    },
  });
}

export function useDeleteFolder() {
  const { actor } = useActor(createActor);
  const typedActor = actor as unknown as TypedActor | null;
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!typedActor) throw new Error("Actor not available");
      return typedActor.deleteFolder(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["folders"] });
      queryClient.invalidateQueries({ queryKey: ["storageSummary"] });
    },
  });
}

// ─── Images ────────────────────────────────────────────────────────────────────

export function useImages(folderId: string | null) {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const typedActor = actor as unknown as TypedActor | null;

  return useQuery<DriveImage[]>({
    queryKey: ["images", folderId],
    queryFn: async () => {
      if (!typedActor || !folderId) return [];
      return typedActor.getImages(folderId);
    },
    enabled: !!typedActor && !actorFetching && !!folderId,
  });
}

export function useUploadImage() {
  const { actor } = useActor(createActor);
  const typedActor = actor as unknown as TypedActor | null;
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      folderId,
      name,
      file,
    }: { folderId: string; name: string; file: File }) => {
      if (!typedActor) throw new Error("Actor not available");
      const bytes = new Uint8Array(await file.arrayBuffer());
      return typedActor.uploadImage(folderId, name, bytes);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["images", variables.folderId],
      });
      queryClient.invalidateQueries({ queryKey: ["storageSummary"] });
    },
  });
}

export function useDeleteImage() {
  const { actor } = useActor(createActor);
  const typedActor = actor as unknown as TypedActor | null;
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!typedActor) throw new Error("Actor not available");
      return typedActor.deleteImage(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["images"] });
      queryClient.invalidateQueries({ queryKey: ["storageSummary"] });
    },
  });
}

// ─── User Profile ──────────────────────────────────────────────────────────────

export function useProfile() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const typedActor = actor as unknown as TypedActor | null;

  const query = useQuery<UserProfile | null>({
    queryKey: ["userProfile"],
    queryFn: async (): Promise<UserProfile | null> => {
      if (!typedActor) throw new Error("Actor not available");
      const result = await typedActor.getCallerUserProfile();
      return result.length > 0 ? (result[0] ?? null) : null;
    },
    enabled: !!typedActor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!typedActor && query.isFetched,
  };
}

export function useSaveProfile() {
  const { actor } = useActor(createActor);
  const typedActor = actor as unknown as TypedActor | null;
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!typedActor) throw new Error("Actor not available");
      return typedActor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userProfile"] });
    },
  });
}

// ─── Ancestors (breadcrumb chain) ─────────────────────────────────────────────

/**
 * Walks the parentId chain from `folderId` up to the root, returning an
 * ordered array [root, ..., direct-parent] — NOT including the current folder.
 */
export function useAncestors(folderId: string | null) {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const typedActor = actor as unknown as TypedActor | null;

  return useQuery<Array<{ id: string; name: string }>>({
    queryKey: ["ancestors", folderId],
    queryFn: async () => {
      if (!typedActor || !folderId) return [];

      const chain: Array<{ id: string; name: string }> = [];
      // Start from the current folder to find its parent
      let currentId: string | undefined = folderId;

      // Safety cap to avoid infinite loops in case of corrupt data
      for (let depth = 0; depth < 20; depth++) {
        if (!currentId) break;
        const result = await typedActor.getFolder(currentId);
        const folder = result.length > 0 ? result[0] : undefined;
        if (!folder) break;

        // If this is the seed (folderId itself), don't add it — we only want ancestors
        if (currentId !== folderId) {
          chain.unshift({ id: folder.id, name: folder.name });
        }

        // Navigate up
        currentId = folder.parentId ?? undefined;
      }

      return chain;
    },
    enabled: !!typedActor && !actorFetching && !!folderId,
  });
}

// ─── Search ────────────────────────────────────────────────────────────────────

export function useSearch(query: string) {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const typedActor = actor as unknown as TypedActor | null;

  return useQuery<SearchResult>({
    queryKey: ["search", query],
    queryFn: async () => {
      if (!typedActor) return { folders: [], images: [] };
      return typedActor.searchContent(query);
    },
    enabled: !!typedActor && !actorFetching && query.trim().length > 1,
  });
}
