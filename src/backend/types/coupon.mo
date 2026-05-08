import CommonTypes "common";

module {
  public type DiscountType = {
    #Percentage;  // percent off
    #Fixed;       // fixed cents off
  };

  public type Coupon = {
    id : CommonTypes.CouponId;
    code : Text;
    discountType : DiscountType;
    discountValue : Nat;  // percent (0-100) or cents
    minOrderAmount : Nat; // minimum order in cents to apply
    maxUses : ?Nat;
    usedCount : Nat;
    expiresAt : ?CommonTypes.Timestamp;
    active : Bool;
    createdAt : CommonTypes.Timestamp;
  };

  public type CouponInput = {
    code : Text;
    discountType : DiscountType;
    discountValue : Nat;
    minOrderAmount : Nat;
    maxUses : ?Nat;
    expiresAt : ?CommonTypes.Timestamp;
    active : Bool;
  };

  public type CouponValidation = {
    valid : Bool;
    discountType : ?DiscountType;
    discountValue : ?Nat;
    errorMessage : ?Text;
  };
};
