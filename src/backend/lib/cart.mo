import Map "mo:core/Map";
import Time "mo:core/Time";
import List "mo:core/List";
import CommonTypes "../types/common";
import CartTypes "../types/cart";

module {
  public type UserId = CommonTypes.UserId;
  public type Cart = CartTypes.Cart;
  public type CartItem = CartTypes.CartItem;
  public type CartItemInput = CartTypes.CartItemInput;

  func emptyCart(userId : UserId) : Cart {
    { userId; items = []; updatedAt = Time.now() };
  };

  public func getCart(
    carts : Map.Map<UserId, Cart>,
    userId : UserId,
  ) : Cart {
    switch (carts.get(userId)) {
      case (?cart) { cart };
      case (null) { emptyCart(userId) };
    };
  };

  public func addItem(
    carts : Map.Map<UserId, Cart>,
    userId : UserId,
    item : CartItemInput,
  ) : Cart {
    let existing = getCart(carts, userId);
    let itemList = List.fromArray<CartItem>(existing.items);
    // Find existing item with same product+size
    let found = itemList.findIndex(func(i) { i.productId == item.productId and i.sizeml == item.sizeml });
    switch (found) {
      case (?idx) {
        let old = itemList.at(idx);
        itemList.put(idx, { old with quantity = old.quantity + item.quantity });
      };
      case (null) {
        let newItem : CartItem = {
          productId = item.productId;
          productName = item.productName;
          sizeml = item.sizeml;
          quantity = item.quantity;
          unitPrice = item.unitPrice;
        };
        itemList.add(newItem);
      };
    };
    let updated : Cart = { userId; items = itemList.toArray(); updatedAt = Time.now() };
    carts.add(userId, updated);
    updated;
  };

  public func updateItemQuantity(
    carts : Map.Map<UserId, Cart>,
    userId : UserId,
    productId : CommonTypes.ProductId,
    sizeml : Nat,
    quantity : Nat,
  ) : Cart {
    let existing = getCart(carts, userId);
    let itemList = List.fromArray<CartItem>(existing.items);
    if (quantity == 0) {
      let filtered = itemList.filter(func(i) { not (i.productId == productId and i.sizeml == sizeml) });
      let updated : Cart = { userId; items = filtered.toArray(); updatedAt = Time.now() };
      carts.add(userId, updated);
      return updated;
    };
    switch (itemList.findIndex(func(i) { i.productId == productId and i.sizeml == sizeml })) {
      case (?idx) {
        let old = itemList.at(idx);
        itemList.put(idx, { old with quantity });
      };
      case (null) {};
    };
    let updated : Cart = { userId; items = itemList.toArray(); updatedAt = Time.now() };
    carts.add(userId, updated);
    updated;
  };

  public func removeItem(
    carts : Map.Map<UserId, Cart>,
    userId : UserId,
    productId : CommonTypes.ProductId,
    sizeml : Nat,
  ) : Cart {
    let existing = getCart(carts, userId);
    let filtered = List.fromArray<CartItem>(existing.items).filter(
      func(i) { not (i.productId == productId and i.sizeml == sizeml) }
    );
    let updated : Cart = { userId; items = filtered.toArray(); updatedAt = Time.now() };
    carts.add(userId, updated);
    updated;
  };

  public func clearCart(
    carts : Map.Map<UserId, Cart>,
    userId : UserId,
  ) {
    let cleared : Cart = { userId; items = []; updatedAt = Time.now() };
    carts.add(userId, cleared);
  };
};
