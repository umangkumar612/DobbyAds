import Map "mo:core/Map";
import Principal "mo:core/Principal";
import ProfileTypes "../types/profile";

module {
  public func getProfile(
    profiles : Map.Map<Principal, ProfileTypes.UserProfile>,
    caller : Principal,
  ) : ?ProfileTypes.UserProfile {
    profiles.get(caller);
  };

  public func updateProfile(
    profiles : Map.Map<Principal, ProfileTypes.UserProfile>,
    caller : Principal,
    displayName : Text,
  ) : () {
    profiles.add(caller, { displayName });
  };
};
