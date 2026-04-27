import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ImageTypes "../types/image";
import Common "../types/common";
import Storage "mo:caffeineai-object-storage/Storage";
import ImageLib "../lib/image";

mixin (
  accessControlState : AccessControl.AccessControlState,
  images : List.List<ImageTypes.Image>,
) {
  public shared ({ caller }) func uploadImage(
    name : Text,
    blob : Storage.ExternalBlob,
    size : Nat,
    folderId : Common.FolderId,
  ) : async ImageTypes.Image {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ImageLib.createImage(images, caller, name, blob, size, folderId);
  };

  public query ({ caller }) func getImages(folderId : Common.FolderId) : async [ImageTypes.Image] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ImageLib.getImages(images, caller, folderId);
  };

  public shared ({ caller }) func updateImage(id : Common.ImageId, name : Text) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ImageLib.updateImage(images, caller, id, name);
  };

  public shared ({ caller }) func deleteImage(id : Common.ImageId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ImageLib.deleteImage(images, caller, id);
  };
};
