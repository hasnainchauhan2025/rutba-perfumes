import Storage "mo:caffeineai-object-storage/Storage";
import CommonTypes "common";

module {
  public type FragranceNotes = {
    top : [Text];
    middle : [Text];
    base : [Text];
  };

  public type ProductVariant = {
    sizeml : Nat;
    price : Nat;  // in cents
    stock : Nat;
    sku : Text;
  };

  public type Product = {
    id : CommonTypes.ProductId;
    name : Text;
    slug : Text;
    description : Text;
    shortDescription : Text;
    images : [Storage.ExternalBlob];
    variants : [ProductVariant];
    fragranceNotes : FragranceNotes;
    category : Text;
    tags : [Text];
    featured : Bool;
    bestseller : Bool;
    limitedEdition : Bool;
    gender : Text;  // "male", "female", "unisex"
    fragranceFamily : Text;
    createdAt : CommonTypes.Timestamp;
    scheduledLaunchAt : ?CommonTypes.Timestamp;
    seoTitle : Text;
    seoDescription : Text;
  };

  // Shared (immutable) version for API boundary
  public type ProductInput = {
    name : Text;
    slug : Text;
    description : Text;
    shortDescription : Text;
    images : [Storage.ExternalBlob];
    variants : [ProductVariant];
    fragranceNotes : FragranceNotes;
    category : Text;
    tags : [Text];
    featured : Bool;
    bestseller : Bool;
    limitedEdition : Bool;
    gender : Text;
    fragranceFamily : Text;
    scheduledLaunchAt : ?CommonTypes.Timestamp;
    seoTitle : Text;
    seoDescription : Text;
  };
};
