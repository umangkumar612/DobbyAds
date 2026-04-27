import List "mo:core/List";
import Principal "mo:core/Principal";
import FolderTypes "../types/folder";
import ImageTypes "../types/image";

module {
  public type StorageSummary = {
    totalFolders : Nat;
    totalImages : Nat;
    totalSize : Nat;
  };

  public func getStorageSummary(
    folders : List.List<FolderTypes.Folder>,
    images : List.List<ImageTypes.Image>,
    caller : Principal,
  ) : StorageSummary {
    let myFolders = folders.filter(func(f) { Principal.equal(f.ownerId, caller) });
    let myImages = images.filter(func(img) { Principal.equal(img.ownerId, caller) });

    let totalSize = myImages.foldLeft(0, func(acc, img) { acc + img.size });

    {
      totalFolders = myFolders.size();
      totalImages = myImages.size();
      totalSize;
    };
  };
};
