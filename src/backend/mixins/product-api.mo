import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import ProductTypes "../types/product";
import ProductLib "../lib/product";

mixin (
  accessControlState : AccessControl.AccessControlState,
  products : Map.Map<CommonTypes.ProductId, ProductTypes.Product>,
  counters : { var nextProductId : Nat; var nextOrderId : Nat; var nextCouponId : Nat; var nextPopupId : Nat; var nextReviewId : Nat; var nextQuizId : Nat },
) {
  public query func getProduct(id : CommonTypes.ProductId) : async ?ProductTypes.Product {
    ProductLib.getProduct(products, id);
  };

  public query func listProducts() : async [ProductTypes.Product] {
    ProductLib.listProducts(products);
  };

  public query func listFeaturedProducts() : async [ProductTypes.Product] {
    ProductLib.listFeaturedProducts(products);
  };

  public shared ({ caller }) func addProduct(input : ProductTypes.ProductInput) : async ProductTypes.Product {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };
    ProductLib.createProduct(products, counters, input);
  };

  public shared ({ caller }) func updateProduct(id : CommonTypes.ProductId, input : ProductTypes.ProductInput) : async ?ProductTypes.Product {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };
    ProductLib.updateProduct(products, id, input);
  };

  public shared ({ caller }) func deleteProduct(id : CommonTypes.ProductId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };
    ProductLib.deleteProduct(products, id);
  };
};
