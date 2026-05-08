import Map "mo:core/Map";
import Time "mo:core/Time";
import Array "mo:core/Array";
import CommonTypes "../types/common";
import ProductTypes "../types/product";

module {
  public type ProductId = CommonTypes.ProductId;
  public type Product = ProductTypes.Product;
  public type ProductInput = ProductTypes.ProductInput;
  public type ProductVariant = ProductTypes.ProductVariant;

  public func createProduct(
    products : Map.Map<ProductId, Product>,
    state : { var nextProductId : Nat; var nextOrderId : Nat; var nextCouponId : Nat; var nextPopupId : Nat; var nextReviewId : Nat; var nextQuizId : Nat },
    input : ProductInput,
  ) : Product {
    let id = state.nextProductId;
    state.nextProductId += 1;
    let product : Product = {
      id;
      name = input.name;
      slug = input.slug;
      description = input.description;
      shortDescription = input.shortDescription;
      images = input.images;
      variants = input.variants;
      fragranceNotes = input.fragranceNotes;
      category = input.category;
      tags = input.tags;
      featured = input.featured;
      bestseller = input.bestseller;
      limitedEdition = input.limitedEdition;
      gender = input.gender;
      fragranceFamily = input.fragranceFamily;
      createdAt = Time.now();
      scheduledLaunchAt = input.scheduledLaunchAt;
      seoTitle = input.seoTitle;
      seoDescription = input.seoDescription;
    };
    products.add(id, product);
    product;
  };

  public func updateProduct(
    products : Map.Map<ProductId, Product>,
    id : ProductId,
    input : ProductInput,
  ) : ?Product {
    switch (products.get(id)) {
      case (null) { null };
      case (?existing) {
        let updated : Product = {
          id = existing.id;
          name = input.name;
          slug = input.slug;
          description = input.description;
          shortDescription = input.shortDescription;
          images = input.images;
          variants = input.variants;
          fragranceNotes = input.fragranceNotes;
          category = input.category;
          tags = input.tags;
          featured = input.featured;
          bestseller = input.bestseller;
          limitedEdition = input.limitedEdition;
          gender = input.gender;
          fragranceFamily = input.fragranceFamily;
          createdAt = existing.createdAt;
          scheduledLaunchAt = input.scheduledLaunchAt;
          seoTitle = input.seoTitle;
          seoDescription = input.seoDescription;
        };
        products.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteProduct(
    products : Map.Map<ProductId, Product>,
    id : ProductId,
  ) : Bool {
    if (products.containsKey(id)) {
      products.remove(id);
      true;
    } else {
      false;
    };
  };

  public func getProduct(
    products : Map.Map<ProductId, Product>,
    id : ProductId,
  ) : ?Product {
    products.get(id);
  };

  public func listProducts(
    products : Map.Map<ProductId, Product>,
  ) : [Product] {
    products.values().toArray();
  };

  public func listFeaturedProducts(
    products : Map.Map<ProductId, Product>,
  ) : [Product] {
    products.values().filter(func(p) { p.featured }).toArray();
  };

  public func deductStock(
    products : Map.Map<ProductId, Product>,
    productId : ProductId,
    sizeml : Nat,
    qty : Nat,
  ) : Bool {
    switch (products.get(productId)) {
      case (null) { false };
      case (?product) {
        let newVariants = product.variants.map(
          func(v) {
            if (v.sizeml == sizeml and v.stock >= qty) {
              { v with stock = v.stock - qty };
            } else { v };
          },
        );
        let updated : Product = { product with variants = newVariants };
        products.add(productId, updated);
        true;
      };
    };
  };
};
