import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import FolderTypes "../types/folder";
import ImageTypes "../types/image";
import StorageLib "../lib/storage";

mixin (
  accessControlState : AccessControl.AccessControlState,
  folders : List.List<FolderTypes.Folder>,
  images : List.List<ImageTypes.Image>,
) {
  public query ({ caller }) func getStorageSummary() : async StorageLib.StorageSummary {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    StorageLib.getStorageSummary(folders, images, caller);
  };
};
