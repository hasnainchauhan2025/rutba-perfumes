import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import CouponTypes "../types/coupon";
import CouponLib "../lib/coupon";

mixin (
  accessControlState : AccessControl.AccessControlState,
  coupons : Map.Map<Text, CouponTypes.Coupon>,
  counters : { var nextProductId : Nat; var nextOrderId : Nat; var nextCouponId : Nat; var nextPopupId : Nat; var nextReviewId : Nat; var nextQuizId : Nat },
) {
  public query func validateCoupon(code : Text, orderAmount : Nat) : async CouponTypes.CouponValidation {
    CouponLib.validateCoupon(coupons, code, orderAmount);
  };

  public shared ({ caller }) func adminCreateCoupon(input : CouponTypes.CouponInput) : async CouponTypes.Coupon {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create coupons");
    };
    CouponLib.createCoupon(coupons, counters, input);
  };

  public shared ({ caller }) func adminListCoupons() : async [CouponTypes.Coupon] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list coupons");
    };
    CouponLib.listCoupons(coupons);
  };

  public shared ({ caller }) func adminDeleteCoupon(code : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete coupons");
    };
    CouponLib.deleteCoupon(coupons, code);
  };
};
