import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import FolderTypes "../types/folder";
import ImageTypes "../types/image";
import Common "../types/common";
import FolderLib "../lib/folder";

mixin (
  accessControlState : AccessControl.AccessControlState,
  folders : List.List<FolderTypes.Folder>,
  images : List.List<ImageTypes.Image>,
) {
  public shared ({ caller }) func createFolder(name : Text, parentId : ?Common.FolderId) : async FolderTypes.Folder {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    FolderLib.createFolder(folders, caller, name, parentId);
  };

  public query ({ caller }) func getFolders() : async [FolderTypes.Folder] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    FolderLib.getFolders(folders, caller);
  };

  public query ({ caller }) func getFolder(id : Common.FolderId) : async ?FolderTypes.Folder {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    FolderLib.getFolder(folders, caller, id);
  };

  public shared ({ caller }) func updateFolder(id : Common.FolderId, name : Text) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    FolderLib.updateFolder(folders, caller, id, name);
  };

  public shared ({ caller }) func deleteFolder(id : Common.FolderId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    FolderLib.deleteFolder(folders, images, caller, id);
  };

  public query ({ caller }) func getFolderSize(id : Common.FolderId) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    FolderLib.getFolderSize(folders, images, id);
  };
};
