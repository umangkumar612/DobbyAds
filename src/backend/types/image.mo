import Common "common";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type Image = {
    id : Common.ImageId;
    name : Text;
    blob : Storage.ExternalBlob;
    size : Nat;
    folderId : Common.FolderId;
    ownerId : Principal;
    createdAt : Common.Timestamp;
  };

  // Shared-safe version for API boundaries (ExternalBlob is already shared-safe)
  public type ImageRecord = {
    id : Common.ImageId;
    name : Text;
    blob : Storage.ExternalBlob;
    size : Nat;
    folderId : Common.FolderId;
    ownerId : Principal;
    createdAt : Common.Timestamp;
  };
};
