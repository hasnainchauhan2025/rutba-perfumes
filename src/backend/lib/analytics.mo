import Map "mo:core/Map";
import CommonTypes "../types/common";
import OrderTypes "../types/order";
import ProductTypes "../types/product";
import AnalyticsTypes "../types/analytics";

module {
  public func computeAnalytics(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    products : Map.Map<CommonTypes.ProductId, ProductTypes.Product>,
    lowStockThreshold : Nat,
  ) : AnalyticsTypes.AdminAnalytics {
    var totalRevenue = 0;
    var totalOrders = 0;
    var pendingOrders = 0;
    var processingOrders = 0;
    var deliveredOrders = 0;
    var cancelledOrders = 0;

    // Track per-product sales
    let soldMap = Map.empty<CommonTypes.ProductId, (Text, Nat, Nat)>(); // (name, qty, revenue)

    for ((_, order) in orders.entries()) {
      totalOrders += 1;
      switch (order.status) {
        case (#Pending) { pendingOrders += 1 };
        case (#Processing) { processingOrders += 1 };
        case (#Delivered) {
          deliveredOrders += 1;
          totalRevenue += order.total;
          for (item in order.items.vals()) {
            switch (soldMap.get(item.productId)) {
              case (null) {
                soldMap.add(item.productId, (item.productName, item.quantity, item.unitPrice * item.quantity));
              };
              case (?(name, qty, rev)) {
                soldMap.add(item.productId, (name, qty + item.quantity, rev + item.unitPrice * item.quantity));
              };
            };
          };
        };
        case (#Cancelled) { cancelledOrders += 1 };
        case (#Packed) {};
        case (#Shipped) {};
      };
    };

    let topProductsList = soldMap.entries().map(
      func((pid, (name, qty, rev))) {
        { productId = pid; productName = name; totalSold = qty; totalRevenue = rev };
      }
    ).toArray();

    // Low stock alerts
    let lowStockAlerts = Map.empty<Text, AnalyticsTypes.LowStockAlert>();
    for ((_, product) in products.entries()) {
      for (variant in product.variants.vals()) {
        if (variant.stock <= lowStockThreshold) {
          let key = product.id.toText() # "-" # variant.sizeml.toText();
          lowStockAlerts.add(key, {
            productId = product.id;
            productName = product.name;
            sizeml = variant.sizeml;
            currentStock = variant.stock;
          });
        };
      };
    };

    {
      totalRevenue;
      totalOrders;
      pendingOrders;
      processingOrders;
      deliveredOrders;
      cancelledOrders;
      topProducts = topProductsList;
      lowStockAlerts = lowStockAlerts.values().toArray();
    };
  };
};
