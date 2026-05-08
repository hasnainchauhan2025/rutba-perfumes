import Map "mo:core/Map";
import Time "mo:core/Time";
import CommonTypes "../types/common";
import CouponTypes "../types/coupon";

module {
  public type CouponId = CommonTypes.CouponId;
  public type Coupon = CouponTypes.Coupon;
  public type CouponInput = CouponTypes.CouponInput;
  public type CouponValidation = CouponTypes.CouponValidation;

  public func createCoupon(
    coupons : Map.Map<Text, Coupon>,
    state : { var nextProductId : Nat; var nextOrderId : Nat; var nextCouponId : Nat; var nextPopupId : Nat; var nextReviewId : Nat; var nextQuizId : Nat },
    input : CouponInput,
  ) : Coupon {
    let id = state.nextCouponId;
    state.nextCouponId += 1;
    let coupon : Coupon = {
      id;
      code = input.code;
      discountType = input.discountType;
      discountValue = input.discountValue;
      minOrderAmount = input.minOrderAmount;
      maxUses = input.maxUses;
      usedCount = 0;
      expiresAt = input.expiresAt;
      active = input.active;
      createdAt = Time.now();
    };
    coupons.add(input.code, coupon);
    coupon;
  };

  public func validateCoupon(
    coupons : Map.Map<Text, Coupon>,
    code : Text,
    orderAmount : Nat,
  ) : CouponValidation {
    switch (coupons.get(code)) {
      case (null) {
        { valid = false; discountType = null; discountValue = null; errorMessage = ?"Coupon not found" };
      };
      case (?coupon) {
        if (not coupon.active) {
          return { valid = false; discountType = null; discountValue = null; errorMessage = ?"Coupon is not active" };
        };
        switch (coupon.expiresAt) {
          case (?exp) {
            if (Time.now() > exp) {
              return { valid = false; discountType = null; discountValue = null; errorMessage = ?"Coupon has expired" };
            };
          };
          case (null) {};
        };
        switch (coupon.maxUses) {
          case (?maxU) {
            if (coupon.usedCount >= maxU) {
              return { valid = false; discountType = null; discountValue = null; errorMessage = ?"Coupon usage limit reached" };
            };
          };
          case (null) {};
        };
        if (orderAmount < coupon.minOrderAmount) {
          return { valid = false; discountType = null; discountValue = null; errorMessage = ?"Order amount below minimum" };
        };
        { valid = true; discountType = ?coupon.discountType; discountValue = ?coupon.discountValue; errorMessage = null };
      };
    };
  };

  public func applyCoupon(
    coupons : Map.Map<Text, Coupon>,
    code : Text,
  ) {
    switch (coupons.get(code)) {
      case (null) {};
      case (?coupon) {
        coupons.add(code, { coupon with usedCount = coupon.usedCount + 1 });
      };
    };
  };

  public func listCoupons(
    coupons : Map.Map<Text, Coupon>,
  ) : [Coupon] {
    coupons.values().toArray();
  };

  public func deleteCoupon(
    coupons : Map.Map<Text, Coupon>,
    code : Text,
  ) {
    coupons.remove(code);
  };
};
