import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import FolderTypes "../types/folder";
import ImageTypes "../types/image";
import SearchLib "../lib/search";

mixin (
  accessControlState : AccessControl.AccessControlState,
  folders : List.List<FolderTypes.Folder>,
  images : List.List<ImageTypes.Image>,
) {
  public query ({ caller }) func searchContent(searchTerm : Text) : async SearchLib.SearchResult {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    SearchLib.searchContent(folders, images, caller, searchTerm);
  };
};
