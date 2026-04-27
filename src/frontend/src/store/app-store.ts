import type { ViewMode } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppState {
  viewMode: ViewMode;
  currentFolderId: string | null;
  searchQuery: string;
  setViewMode: (mode: ViewMode) => void;
  setCurrentFolderId: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      viewMode: "grid",
      currentFolderId: null,
      searchQuery: "",
      setViewMode: (mode) => set({ viewMode: mode }),
      setCurrentFolderId: (id) => set({ currentFolderId: id }),
      setSearchQuery: (query) => set({ searchQuery: query }),
    }),
    {
      name: "drivenest-app-store",
      partialize: (state) => ({
        viewMode: state.viewMode,
        currentFolderId: state.currentFolderId,
      }),
    },
  ),
);
