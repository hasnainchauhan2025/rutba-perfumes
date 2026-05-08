import Map "mo:core/Map";
import Time "mo:core/Time";
import CommonTypes "../types/common";
import OrderTypes "../types/order";

module {
  public type OrderId = CommonTypes.OrderId;
  public type UserId = CommonTypes.UserId;
  public type Order = OrderTypes.Order;
  public type OrderInput = OrderTypes.OrderInput;
  public type OrderStatus = OrderTypes.OrderStatus;

  func computeTotals(items : [OrderTypes.OrderItem]) : Nat {
    var total = 0;
    for (item in items.vals()) {
      total += item.unitPrice * item.quantity;
    };
    total;
  };

  public func createOrder(
    orders : Map.Map<OrderId, Order>,
    state : { var nextProductId : Nat; var nextOrderId : Nat; var nextCouponId : Nat; var nextPopupId : Nat; var nextReviewId : Nat; var nextQuizId : Nat },
    userId : UserId,
    input : OrderInput,
    discount : Nat,
  ) : Order {
    let id = state.nextOrderId;
    state.nextOrderId += 1;
    let subtotal = computeTotals(input.items);
    let tax = subtotal / 10; // 10% tax
    let total = if (subtotal + tax > discount) { subtotal + tax - discount } else { 0 };
    let now = Time.now();
    let order : Order = {
      id;
      userId;
      items = input.items;
      shippingAddress = input.shippingAddress;
      subtotal;
      discount;
      tax;
      total;
      status = #Pending;
      couponCode = input.couponCode;
      stripeSessionId = null;
      paymentMethod = input.paymentMethod;
      createdAt = now;
      updatedAt = now;
    };
    orders.add(id, order);
    order;
  };

  public func getOrder(
    orders : Map.Map<OrderId, Order>,
    id : OrderId,
  ) : ?Order {
    orders.get(id);
  };

  public func getUserOrders(
    orders : Map.Map<OrderId, Order>,
    userId : UserId,
  ) : [Order] {
    orders.values().filter(func(o) { o.userId == userId }).toArray();
  };

  public func listAllOrders(
    orders : Map.Map<OrderId, Order>,
  ) : [Order] {
    orders.values().toArray();
  };

  public func updateOrderStatus(
    orders : Map.Map<OrderId, Order>,
    id : OrderId,
    status : OrderStatus,
  ) : ?Order {
    switch (orders.get(id)) {
      case (null) { null };
      case (?order) {
        let updated : Order = { order with status; updatedAt = Time.now() };
        orders.add(id, updated);
        ?updated;
      };
    };
  };

  public func setStripeSession(
    orders : Map.Map<OrderId, Order>,
    id : OrderId,
    sessionId : Text,
  ) : ?Order {
    switch (orders.get(id)) {
      case (null) { null };
      case (?order) {
        let updated : Order = { order with stripeSessionId = ?sessionId; updatedAt = Time.now() };
        orders.add(id, updated);
        ?updated;
      };
    };
  };
};
