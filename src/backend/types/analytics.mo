import CommonTypes "common";

module {
  public type TopProduct = {
    productId : CommonTypes.ProductId;
    productName : Text;
    totalSold : Nat;
    totalRevenue : Nat;  // in cents
  };

  public type LowStockAlert = {
    productId : CommonTypes.ProductId;
    productName : Text;
    sizeml : Nat;
    currentStock : Nat;
  };

  public type AdminAnalytics = {
    totalRevenue : Nat;
    totalOrders : Nat;
    pendingOrders : Nat;
    processingOrders : Nat;
    deliveredOrders : Nat;
    cancelledOrders : Nat;
    topProducts : [TopProduct];
    lowStockAlerts : [LowStockAlert];
  };
};
