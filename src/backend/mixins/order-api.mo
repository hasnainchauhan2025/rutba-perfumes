import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import OrderTypes "../types/order";
import OrderLib "../lib/order";

mixin (
  accessControlState : AccessControl.AccessControlState,
  orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
  counters : { var nextProductId : Nat; var nextOrderId : Nat; var nextCouponId : Nat; var nextPopupId : Nat; var nextReviewId : Nat; var nextQuizId : Nat },
) {

  public query ({ caller }) func getUserOrders() : async [OrderTypes.Order] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    OrderLib.getUserOrders(orders, caller);
  };

  public query ({ caller }) func getOrder(id : CommonTypes.OrderId) : async ?OrderTypes.Order {
    switch (OrderLib.getOrder(orders, id)) {
      case (null) { null };
      case (?order) {
        if (order.userId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Cannot view other user's orders");
        };
        ?order;
      };
    };
  };

  public shared ({ caller }) func createOrder(input : OrderTypes.OrderInput, discount : Nat) : async OrderTypes.Order {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    OrderLib.createOrder(orders, counters, caller, input, discount);
  };

  public shared ({ caller }) func adminListOrders() : async [OrderTypes.Order] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list all orders");
    };
    OrderLib.listAllOrders(orders);
  };

  public shared ({ caller }) func adminUpdateOrderStatus(id : CommonTypes.OrderId, status : OrderTypes.OrderStatus) : async ?OrderTypes.Order {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update order status");
    };
    OrderLib.updateOrderStatus(orders, id, status);
  };

  public shared ({ caller }) func setOrderStripeSession(id : CommonTypes.OrderId, sessionId : Text) : async ?OrderTypes.Order {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    // Only allow the order owner or admin
    switch (OrderLib.getOrder(orders, id)) {
      case (null) { null };
      case (?order) {
        if (order.userId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Cannot update other user's order");
        };
        OrderLib.setStripeSession(orders, id, sessionId);
      };
    };
  };
};
