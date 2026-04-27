import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import ProfileTypes "types/profile";
import FolderTypes "types/folder";
import ImageTypes "types/image";
import ProfileMixin "mixins/profile-api";
import FolderMixin "mixins/folder-api";
import ImageMixin "mixins/image-api";
import SearchMixin "mixins/search-api";
import StorageSummaryMixin "mixins/storage-summary-api";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinObjectStorage();

  let profiles = Map.empty<Principal, ProfileTypes.UserProfile>();
  let folders = List.empty<FolderTypes.Folder>();
  let images = List.empty<ImageTypes.Image>();

  include ProfileMixin(accessControlState, profiles);
  include FolderMixin(accessControlState, folders, images);
  include ImageMixin(accessControlState, images);
  include SearchMixin(accessControlState, folders, images);
  include StorageSummaryMixin(accessControlState, folders, images);
};
