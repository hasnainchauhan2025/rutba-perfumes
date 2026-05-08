import Map "mo:core/Map";
import Set "mo:core/Set";
import CommonTypes "../types/common";

module {
  public type UserId = CommonTypes.UserId;
  public type ProductId = CommonTypes.ProductId;

  public func getWishlist(
    wishlists : Map.Map<UserId, Set.Set<ProductId>>,
    userId : UserId,
  ) : [ProductId] {
    switch (wishlists.get(userId)) {
      case (null) { [] };
      case (?s) { s.values().toArray() };
    };
  };

  public func addToWishlist(
    wishlists : Map.Map<UserId, Set.Set<ProductId>>,
    userId : UserId,
    productId : ProductId,
  ) {
    let s = switch (wishlists.get(userId)) {
      case (null) { Set.empty<ProductId>() };
      case (?existing) { existing };
    };
    s.add(productId);
    wishlists.add(userId, s);
  };

  public func removeFromWishlist(
    wishlists : Map.Map<UserId, Set.Set<ProductId>>,
    userId : UserId,
    productId : ProductId,
  ) {
    switch (wishlists.get(userId)) {
      case (null) {};
      case (?s) {
        s.remove(productId);
        wishlists.add(userId, s);
      };
    };
  };
};
