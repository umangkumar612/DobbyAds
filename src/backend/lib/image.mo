import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Int "mo:core/Int";
import ImageTypes "../types/image";
import Common "../types/common";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  func generateId(prefix : Text, size : Nat) : Text {
    prefix # Time.now().toText() # "_" # size.toInt().toText();
  };

  public func createImage(
    images : List.List<ImageTypes.Image>,
    caller : Principal,
    name : Text,
    blob : Storage.ExternalBlob,
    size : Nat,
    folderId : Common.FolderId,
  ) : ImageTypes.Image {
    let image : ImageTypes.Image = {
      id = generateId("i", images.size());
      name;
      blob;
      size;
      folderId;
      ownerId = caller;
      createdAt = Time.now();
    };
    images.add(image);
    image;
  };

  public func getImages(
    images : List.List<ImageTypes.Image>,
    caller : Principal,
    folderId : Common.FolderId,
  ) : [ImageTypes.Image] {
    images.filter(func(img) {
      img.folderId == folderId and Principal.equal(img.ownerId, caller)
    }).toArray();
  };

  public func updateImage(
    images : List.List<ImageTypes.Image>,
    caller : Principal,
    id : Common.ImageId,
    name : Text,
  ) : Bool {
    var found = false;
    images.mapInPlace(func(img) {
      if (img.id == id and Principal.equal(img.ownerId, caller)) {
        found := true;
        { img with name }
      } else {
        img
      }
    });
    found;
  };

  public func deleteImage(
    images : List.List<ImageTypes.Image>,
    caller : Principal,
    id : Common.ImageId,
  ) : Bool {
    let existsBefore = switch (images.find(func(img) {
      img.id == id and Principal.equal(img.ownerId, caller)
    })) {
      case (?_) { true };
      case null { false };
    };
    if (not existsBefore) { return false };

    let kept = images.filter(func(img) {
      not (img.id == id and Principal.equal(img.ownerId, caller))
    });
    images.clear();
    images.append(kept);
    true;
  };
};
