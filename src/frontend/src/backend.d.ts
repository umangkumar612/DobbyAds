import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type ImageId = string;
export interface SearchResult {
    folders: Array<Folder>;
    images: Array<Image>;
}
export type Timestamp = bigint;
export type FolderId = string;
export interface Image {
    id: ImageId;
    ownerId: Principal;
    blob: ExternalBlob;
    name: string;
    createdAt: Timestamp;
    size: bigint;
    folderId: FolderId;
}
export interface Folder {
    id: FolderId;
    ownerId: Principal;
    name: string;
    createdAt: Timestamp;
    parentId?: FolderId;
}
export interface StorageSummary {
    totalFolders: bigint;
    totalSize: bigint;
    totalImages: bigint;
}
export interface UserProfile {
    displayName: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createFolder(name: string, parentId: FolderId | null): Promise<Folder>;
    deleteFolder(id: FolderId): Promise<boolean>;
    deleteImage(id: ImageId): Promise<boolean>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFolder(id: FolderId): Promise<Folder | null>;
    getFolderSize(id: FolderId): Promise<bigint>;
    getFolders(): Promise<Array<Folder>>;
    getImages(folderId: FolderId): Promise<Array<Image>>;
    getProfile(): Promise<UserProfile | null>;
    getStorageSummary(): Promise<StorageSummary>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchContent(searchTerm: string): Promise<SearchResult>;
    updateFolder(id: FolderId, name: string): Promise<boolean>;
    updateImage(id: ImageId, name: string): Promise<boolean>;
    updateProfile(displayName: string): Promise<void>;
    uploadImage(name: string, blob: ExternalBlob, size: bigint, folderId: FolderId): Promise<Image>;
}
