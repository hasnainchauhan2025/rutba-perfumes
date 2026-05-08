import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import ReviewTypes "../types/review";
import ReviewLib "../lib/review";

mixin (
  accessControlState : AccessControl.AccessControlState,
  reviews : Map.Map<CommonTypes.ReviewId, ReviewTypes.Review>,
  counters : { var nextProductId : Nat; var nextOrderId : Nat; var nextCouponId : Nat; var nextPopupId : Nat; var nextReviewId : Nat; var nextQuizId : Nat },
) {
  public query func getProductReviews(productId : CommonTypes.ProductId) : async [ReviewTypes.Review] {
    ReviewLib.getProductReviews(reviews, productId);
  };

  public shared ({ caller }) func addReview(input : ReviewTypes.ReviewInput, userName : Text) : async ReviewTypes.Review {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to submit a review");
    };
    ReviewLib.addReview(reviews, counters, caller, userName, input);
  };

  public shared ({ caller }) func adminDeleteReview(id : CommonTypes.ReviewId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete reviews");
    };
    ReviewLib.deleteReview(reviews, id, caller);
  };
};
