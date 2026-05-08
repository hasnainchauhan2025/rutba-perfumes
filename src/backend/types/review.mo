import CommonTypes "common";

module {
  public type Review = {
    id : CommonTypes.ReviewId;
    productId : CommonTypes.ProductId;
    userId : CommonTypes.UserId;
    userName : Text;
    rating : Nat;  // 1-5
    comment : Text;
    createdAt : CommonTypes.Timestamp;
  };

  public type ReviewInput = {
    productId : CommonTypes.ProductId;
    rating : Nat;
    comment : Text;
  };
};
