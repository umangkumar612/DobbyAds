import List "mo:core/List";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import FolderTypes "../types/folder";
import ImageTypes "../types/image";

module {
  public type SearchResult = {
    folders : [FolderTypes.Folder];
    images : [ImageTypes.Image];
  };

  public func searchContent(
    folders : List.List<FolderTypes.Folder>,
    images : List.List<ImageTypes.Image>,
    caller : Principal,
    searchTerm : Text,
  ) : SearchResult {
    let term = searchTerm.toLower();

    let matchedFolders = folders.filter(func(f) {
      Principal.equal(f.ownerId, caller) and f.name.toLower().contains(#text term)
    }).toArray();

    let matchedImages = images.filter(func(img) {
      Principal.equal(img.ownerId, caller) and img.name.toLower().contains(#text term)
    }).toArray();

    { folders = matchedFolders; images = matchedImages };
  };
};
