import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import PopupTypes "../types/popup";
import PopupLib "../lib/popup";

mixin (
  accessControlState : AccessControl.AccessControlState,
  popups : Map.Map<CommonTypes.PopupId, PopupTypes.Popup>,
  counters : { var nextProductId : Nat; var nextOrderId : Nat; var nextCouponId : Nat; var nextPopupId : Nat; var nextReviewId : Nat; var nextQuizId : Nat },
) {
  public query func getActivePopups() : async [PopupTypes.Popup] {
    PopupLib.getActivePopups(popups);
  };

  public shared ({ caller }) func adminCreatePopup(input : PopupTypes.PopupInput) : async PopupTypes.Popup {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create popups");
    };
    PopupLib.createPopup(popups, counters, input);
  };

  public shared ({ caller }) func adminUpdatePopup(id : CommonTypes.PopupId, input : PopupTypes.PopupInput) : async ?PopupTypes.Popup {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update popups");
    };
    PopupLib.updatePopup(popups, id, input);
  };

  public shared ({ caller }) func adminDeletePopup(id : CommonTypes.PopupId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete popups");
    };
    PopupLib.deletePopup(popups, id);
  };

  public shared ({ caller }) func adminListPopups() : async [PopupTypes.Popup] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list popups");
    };
    PopupLib.listPopups(popups);
  };

  public shared func recordPopupImpression(id : CommonTypes.PopupId) : async () {
    PopupLib.recordImpression(popups, id);
  };

  public shared func recordPopupClick(id : CommonTypes.PopupId) : async () {
    PopupLib.recordClick(popups, id);
  };
};
