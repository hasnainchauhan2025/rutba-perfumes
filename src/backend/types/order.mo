import CommonTypes "common";

module {
  public type OrderStatus = {
    #Pending;
    #Processing;
    #Packed;
    #Shipped;
    #Delivered;
    #Cancelled;
  };

  public type OrderItem = {
    productId : CommonTypes.ProductId;
    productName : Text;
    sizeml : Nat;
    quantity : Nat;
    unitPrice : Nat;  // in cents
  };

  public type ShippingAddress = {
    fullName : Text;
    addressLine1 : Text;
    addressLine2 : Text;
    city : Text;
    state : Text;
    postalCode : Text;
    country : Text;
    phone : Text;
  };

  public type Order = {
    id : CommonTypes.OrderId;
    userId : CommonTypes.UserId;
    items : [OrderItem];
    shippingAddress : ShippingAddress;
    subtotal : Nat;    // in cents
    discount : Nat;    // in cents
    tax : Nat;         // in cents
    total : Nat;       // in cents
    status : OrderStatus;
    couponCode : ?Text;
    stripeSessionId : ?Text;
    paymentMethod : Text;  // "stripe", "cod"
    createdAt : CommonTypes.Timestamp;
    updatedAt : CommonTypes.Timestamp;
  };

  public type OrderInput = {
    items : [OrderItem];
    shippingAddress : ShippingAddress;
    couponCode : ?Text;
    paymentMethod : Text;
  };
};
