import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import OrderTypes "../types/order";
import ProductTypes "../types/product";
import AnalyticsTypes "../types/analytics";
import AnalyticsLib "../lib/analytics";

mixin (
  accessControlState : AccessControl.AccessControlState,
  orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
  products : Map.Map<CommonTypes.ProductId, ProductTypes.Product>,
) {
  public shared ({ caller }) func getAdminAnalytics() : async AnalyticsTypes.AdminAnalytics {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view analytics");
    };
    AnalyticsLib.computeAnalytics(orders, products, 5);
  };
};
