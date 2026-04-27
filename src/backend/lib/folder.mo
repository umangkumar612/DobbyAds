import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Int "mo:core/Int";
import FolderTypes "../types/folder";
import ImageTypes "../types/image";
import Common "../types/common";

module {
  func generateId(prefix : Text, size : Nat) : Text {
    prefix # Time.now().toText() # "_" # size.toInt().toText();
  };

  public func createFolder(
    folders : List.List<FolderTypes.Folder>,
    caller : Principal,
    name : Text,
    parentId : ?Common.FolderId,
  ) : FolderTypes.Folder {
    let folder : FolderTypes.Folder = {
      id = generateId("f", folders.size());
      name;
      parentId;
      ownerId = caller;
      createdAt = Time.now();
    };
    folders.add(folder);
    folder;
  };

  public func getFolders(
    folders : List.List<FolderTypes.Folder>,
    caller : Principal,
  ) : [FolderTypes.Folder] {
    folders.filter(func(f) { Principal.equal(f.ownerId, caller) }).toArray();
  };

  public func getFolder(
    folders : List.List<FolderTypes.Folder>,
    caller : Principal,
    id : Common.FolderId,
  ) : ?FolderTypes.Folder {
    folders.find(func(f) {
      f.id == id and Principal.equal(f.ownerId, caller)
    });
  };

  public func updateFolder(
    folders : List.List<FolderTypes.Folder>,
    caller : Principal,
    id : Common.FolderId,
    name : Text,
  ) : Bool {
    var found = false;
    folders.mapInPlace(func(f) {
      if (f.id == id and Principal.equal(f.ownerId, caller)) {
        found := true;
        { f with name }
      } else {
        f
      }
    });
    found;
  };

  // Collect all descendant folder IDs (including root) via BFS
  func collectDescendantIds(
    folders : List.List<FolderTypes.Folder>,
    rootId : Common.FolderId,
  ) : List.List<Common.FolderId> {
    let result = List.empty<Common.FolderId>();
    result.add(rootId);
    var i = 0;
    while (i < result.size()) {
      let parentId = result.at(i);
      folders.forEach(func(f) {
        switch (f.parentId) {
          case (?pid) {
            if (pid == parentId) {
              result.add(f.id);
            }
          };
          case null {};
        }
      });
      i += 1;
    };
    result;
  };

  public func deleteFolder(
    folders : List.List<FolderTypes.Folder>,
    images : List.List<ImageTypes.Image>,
    caller : Principal,
    id : Common.FolderId,
  ) : Bool {
    // Verify ownership
    let rootExists = switch (folders.find(func(f) { f.id == id })) {
      case (?f) { Principal.equal(f.ownerId, caller) };
      case null { false };
    };
    if (not rootExists) { return false };

    let toDelete = collectDescendantIds(folders, id);

    // Remove all descendant folders
    let keptFolders = folders.filter(func(f) {
      not toDelete.any(func(did) { did == f.id })
    });
    folders.clear();
    folders.append(keptFolders);

    // Remove images in all deleted folders
    let keptImages = images.filter(func(img) {
      not toDelete.any(func(did) { did == img.folderId })
    });
    images.clear();
    images.append(keptImages);

    true;
  };

  public func getFolderSize(
    folders : List.List<FolderTypes.Folder>,
    images : List.List<ImageTypes.Image>,
    id : Common.FolderId,
  ) : Nat {
    let descendantIds = collectDescendantIds(folders, id);
    images.foldLeft<Nat, ImageTypes.Image>(0, func(acc, img) {
      if (descendantIds.any(func(fid) { fid == img.folderId })) {
        acc + img.size
      } else {
        acc
      }
    });
  };
};
