import CommonTypes "common";

module {
  public type CartItem = {
    productId : CommonTypes.ProductId;
    productName : Text;
    sizeml : Nat;
    quantity : Nat;
    unitPrice : Nat;  // in cents
  };

  public type Cart = {
    userId : CommonTypes.UserId;
    items : [CartItem];
    updatedAt : CommonTypes.Timestamp;
  };

  public type CartItemInput = {
    productId : CommonTypes.ProductId;
    productName : Text;
    sizeml : Nat;
    quantity : Nat;
    unitPrice : Nat;
  };
};
