import Map "mo:core/Map";
import Time "mo:core/Time";
import CommonTypes "../types/common";
import ReviewTypes "../types/review";

module {
  public type ReviewId = CommonTypes.ReviewId;
  public type Review = ReviewTypes.Review;
  public type ReviewInput = ReviewTypes.ReviewInput;

  public func addReview(
    reviews : Map.Map<ReviewId, Review>,
    state : { var nextProductId : Nat; var nextOrderId : Nat; var nextCouponId : Nat; var nextPopupId : Nat; var nextReviewId : Nat; var nextQuizId : Nat },
    userId : CommonTypes.UserId,
    userName : Text,
    input : ReviewInput,
  ) : Review {
    let id = state.nextReviewId;
    state.nextReviewId += 1;
    let review : Review = {
      id;
      productId = input.productId;
      userId;
      userName;
      rating = input.rating;
      comment = input.comment;
      createdAt = Time.now();
    };
    reviews.add(id, review);
    review;
  };

  public func getProductReviews(
    reviews : Map.Map<ReviewId, Review>,
    productId : CommonTypes.ProductId,
  ) : [Review] {
    reviews.values().filter(func(r) { r.productId == productId }).toArray();
  };

  public func deleteReview(
    reviews : Map.Map<ReviewId, Review>,
    id : ReviewId,
    _callerId : CommonTypes.UserId,
  ) : Bool {
    switch (reviews.get(id)) {
      case (null) { false };
      case (?_review) {
        reviews.remove(id);
        true;
      };
    };
  };
};
