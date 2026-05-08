import Map "mo:core/Map";
import Time "mo:core/Time";
import CommonTypes "../types/common";
import PopupTypes "../types/popup";

module {
  public type PopupId = CommonTypes.PopupId;
  public type Popup = PopupTypes.Popup;
  public type PopupInput = PopupTypes.PopupInput;

  public func createPopup(
    popups : Map.Map<PopupId, Popup>,
    state : { var nextProductId : Nat; var nextOrderId : Nat; var nextCouponId : Nat; var nextPopupId : Nat; var nextReviewId : Nat; var nextQuizId : Nat },
    input : PopupInput,
  ) : Popup {
    let id = state.nextPopupId;
    state.nextPopupId += 1;
    let now = Time.now();
    let popup : Popup = {
      id;
      productId = input.productId;
      title = input.title;
      description = input.description;
      image = input.image;
      enabled = input.enabled;
      target = input.target;
      displayDelaySeconds = input.displayDelaySeconds;
      frequencyHours = input.frequencyHours;
      startsAt = input.startsAt;
      expiresAt = input.expiresAt;
      impressions = 0;
      clicks = 0;
      createdAt = now;
      updatedAt = now;
    };
    popups.add(id, popup);
    popup;
  };

  public func updatePopup(
    popups : Map.Map<PopupId, Popup>,
    id : PopupId,
    input : PopupInput,
  ) : ?Popup {
    switch (popups.get(id)) {
      case (null) { null };
      case (?existing) {
        let updated : Popup = {
          id = existing.id;
          productId = input.productId;
          title = input.title;
          description = input.description;
          image = input.image;
          enabled = input.enabled;
          target = input.target;
          displayDelaySeconds = input.displayDelaySeconds;
          frequencyHours = input.frequencyHours;
          startsAt = input.startsAt;
          expiresAt = input.expiresAt;
          impressions = existing.impressions;
          clicks = existing.clicks;
          createdAt = existing.createdAt;
          updatedAt = Time.now();
        };
        popups.add(id, updated);
        ?updated;
      };
    };
  };

  public func deletePopup(
    popups : Map.Map<PopupId, Popup>,
    id : PopupId,
  ) : Bool {
    if (popups.containsKey(id)) {
      popups.remove(id);
      true;
    } else {
      false;
    };
  };

  public func listPopups(
    popups : Map.Map<PopupId, Popup>,
  ) : [Popup] {
    popups.values().toArray();
  };

  public func getActivePopups(
    popups : Map.Map<PopupId, Popup>,
  ) : [Popup] {
    let now = Time.now();
    popups.values().filter(func(p) {
      if (not p.enabled) { return false };
      switch (p.startsAt) {
        case (?s) { if (now < s) { return false } };
        case (null) {};
      };
      switch (p.expiresAt) {
        case (?e) { if (now > e) { return false } };
        case (null) {};
      };
      true;
    }).toArray();
  };

  public func recordImpression(
    popups : Map.Map<PopupId, Popup>,
    id : PopupId,
  ) {
    switch (popups.get(id)) {
      case (null) {};
      case (?popup) {
        popups.add(id, { popup with impressions = popup.impressions + 1; updatedAt = Time.now() });
      };
    };
  };

  public func recordClick(
    popups : Map.Map<PopupId, Popup>,
    id : PopupId,
  ) {
    switch (popups.get(id)) {
      case (null) {};
      case (?popup) {
        popups.add(id, { popup with clicks = popup.clicks + 1; updatedAt = Time.now() });
      };
    };
  };
};
