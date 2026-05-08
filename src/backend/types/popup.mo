import Storage "mo:caffeineai-object-storage/Storage";
import CommonTypes "common";

module {
  public type PopupTarget = {
    #AllUsers;
    #NewVisitors;
    #ReturningUsers;
    #MobileOnly;
    #DesktopOnly;
  };

  public type Popup = {
    id : CommonTypes.PopupId;
    productId : ?CommonTypes.ProductId;
    title : Text;
    description : Text;
    image : ?Storage.ExternalBlob;
    enabled : Bool;
    target : PopupTarget;
    displayDelaySeconds : Nat;
    frequencyHours : Nat;  // 0 = show every visit
    startsAt : ?CommonTypes.Timestamp;
    expiresAt : ?CommonTypes.Timestamp;
    impressions : Nat;
    clicks : Nat;
    createdAt : CommonTypes.Timestamp;
    updatedAt : CommonTypes.Timestamp;
  };

  public type PopupInput = {
    productId : ?CommonTypes.ProductId;
    title : Text;
    description : Text;
    image : ?Storage.ExternalBlob;
    enabled : Bool;
    target : PopupTarget;
    displayDelaySeconds : Nat;
    frequencyHours : Nat;
    startsAt : ?CommonTypes.Timestamp;
    expiresAt : ?CommonTypes.Timestamp;
  };
};
