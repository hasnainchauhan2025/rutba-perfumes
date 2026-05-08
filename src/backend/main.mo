import Map "mo:core/Map";
import Set "mo:core/Set";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import Stripe "mo:caffeineai-stripe/stripe";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Runtime "mo:core/Runtime";
import CommonTypes "types/common";
import ProductTypes "types/product";
import CartTypes "types/cart";
import OrderTypes "types/order";
import CouponTypes "types/coupon";
import PopupTypes "types/popup";
import ReviewTypes "types/review";
import QuizTypes "types/quiz";
import ProductLib "lib/product";
import ProductMixin "mixins/product-api";
import CartMixin "mixins/cart-api";
import WishlistMixin "mixins/wishlist-api";
import OrderMixin "mixins/order-api";
import CouponMixin "mixins/coupon-api";
import PopupMixin "mixins/popup-api";
import ReviewMixin "mixins/review-api";
import QuizMixin "mixins/quiz-api";
import AnalyticsMixin "mixins/analytics-api";

actor {
  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Object storage
  include MixinObjectStorage();

  // Shared counter state
  let counters = {
    var nextProductId : Nat = 1;
    var nextOrderId : Nat = 1;
    var nextCouponId : Nat = 1;
    var nextPopupId : Nat = 1;
    var nextReviewId : Nat = 1;
    var nextQuizId : Nat = 1;
  };

  // Seed tracking
  let seedState = { var seeded : Bool = false };

  // Domain state
  let products    = Map.empty<CommonTypes.ProductId, ProductTypes.Product>();
  let carts       = Map.empty<CommonTypes.UserId, CartTypes.Cart>();
  let wishlists   = Map.empty<CommonTypes.UserId, Set.Set<CommonTypes.ProductId>>();
  let orders      = Map.empty<CommonTypes.OrderId, OrderTypes.Order>();
  let coupons     = Map.empty<Text, CouponTypes.Coupon>();
  let popups      = Map.empty<CommonTypes.PopupId, PopupTypes.Popup>();
  let reviews     = Map.empty<CommonTypes.ReviewId, ReviewTypes.Review>();
  let quizResults = Map.empty<CommonTypes.UserId, QuizTypes.QuizResult>();

  // Stripe config
  var stripeConfiguration : ?Stripe.StripeConfiguration = null;

  // Domain mixins
  include ProductMixin(accessControlState, products, counters);
  include CartMixin(accessControlState, carts);
  include WishlistMixin(accessControlState, wishlists);
  include OrderMixin(accessControlState, orders, counters);
  include CouponMixin(accessControlState, coupons, counters);
  include PopupMixin(accessControlState, popups, counters);
  include ReviewMixin(accessControlState, reviews, counters);
  include QuizMixin(accessControlState, quizResults, counters);
  include AnalyticsMixin(accessControlState, orders, products);

  // Stripe functions (must be declared directly in actor)
  public query func isStripeConfigured() : async Bool {
    stripeConfiguration != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can configure Stripe");
    };
    stripeConfiguration := ?config;
  };

  public shared ({ caller }) func createCheckoutSession(
    items : [Stripe.ShoppingItem],
    successUrl : Text,
    cancelUrl : Text,
  ) : async Text {
    let config = switch (stripeConfiguration) {
      case (null) { Runtime.trap("Stripe is not configured") };
      case (?c) { c };
    };
    await Stripe.createCheckoutSession(config, caller, items, successUrl, cancelUrl, transform);
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    let config = switch (stripeConfiguration) {
      case (null) { Runtime.trap("Stripe is not configured") };
      case (?c) { c };
    };
    await Stripe.getSessionStatus(config, sessionId, transform);
  };

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // HTTP outcalls for AI quiz recommendations
  public func callAiRecommendation(requestBody : Text) : async Text {
    let url = "https://api.example.com/ai/fragrance-recommend";
    let headers : [OutCall.Header] = [
      { name = "Content-Type"; value = "application/json" },
    ];
    await OutCall.httpPostRequest(url, headers, requestBody, transform);
  };

  // Sample data seed — callable once on first deploy
  public shared ({ caller }) func seedSampleData() : async Text {
    if (seedState.seeded) {
      return "Already seeded";
    };
    let notes1 : ProductTypes.FragranceNotes = { top = ["Bergamot", "Cardamom"]; middle = ["Oud", "Rose"]; base = ["Amber", "Musk", "Sandalwood"] };
    let notes2 : ProductTypes.FragranceNotes = { top = ["Saffron", "Pepper"]; middle = ["Oud", "Leather"]; base = ["Vetiver", "Patchouli", "Incense"] };
    let notes3 : ProductTypes.FragranceNotes = { top = ["Orange Blossom", "Neroli"]; middle = ["Jasmine", "Iris"]; base = ["White Musk", "Cedarwood"] };
    let notes4 : ProductTypes.FragranceNotes = { top = ["Grapefruit", "Mint"]; middle = ["Aquatics", "Violet"]; base = ["Ambergris", "White Cedar"] };
    let notes5 : ProductTypes.FragranceNotes = { top = ["Rose", "Raspberry"]; middle = ["Patchouli", "Sandalwood"]; base = ["Vanilla", "Musk", "Labdanum"] };
    let notes6 : ProductTypes.FragranceNotes = { top = ["Elemi", "Black Pepper"]; middle = ["Oud", "Tobacco"]; base = ["Dark Amber", "Oud Wood", "Civet"] };

    let variants30_50_100 = func(p1 : Nat, p2 : Nat, p3 : Nat) : [ProductTypes.ProductVariant] {
      [
        { sizeml = 30; price = p1; stock = 50; sku = "" },
        { sizeml = 50; price = p2; stock = 40; sku = "" },
        { sizeml = 100; price = p3; stock = 30; sku = "" },
      ];
    };

    let sampleProducts : [(Text, Text, Text, Text, ProductTypes.FragranceNotes, Bool, Bool, Bool, Text, Text)] = [
      ("RUTBA Noir", "rutba-noir", "A dark, mysterious masterpiece blending rare oud with rich amber and musk.", "Dark. Mysterious. Iconic.", notes1, true, true, false, "unisex", "Oriental"),
      ("RUTBA Saffron Royale", "rutba-saffron-royale", "The luxurious warmth of saffron entwined with deep oud and leather accords.", "Royally complex, undeniably bold.", notes2, true, false, true, "male", "Aromatic Oriental"),
      ("RUTBA Blanche", "rutba-blanche", "Pure floral elegance — orange blossom and jasmine over cedarwood and white musk.", "Effortlessly pure and radiant.", notes3, false, false, false, "female", "Floral"),
      ("RUTBA Aqua Royale", "rutba-aqua-royale", "A fresh aquatic breath of citrus and ocean accord grounded in white cedar.", "Light. Fresh. Masculine energy.", notes4, false, true, false, "male", "Aquatic Fresh"),
      ("RUTBA Rosa Intensa", "rutba-rosa-intensa", "An intense rose accord layered with raspberry and sweet vanilla base.", "Romantic. Sensual. Unforgettable.", notes5, true, true, true, "female", "Floral Oriental"),
      ("RUTBA Oud Majesty", "rutba-oud-majesty", "The pinnacle of Arabian luxury — aged oud, tobacco and dark amber in perfect harmony.", "The scent of royalty.", notes6, true, false, true, "unisex", "Woody Oriental"),
    ];

    for ((name, slug, desc, shortDesc, fragranceNotes, featured, bestseller, limitedEdition, gender, fragranceFamily) in sampleProducts.vals()) {
      let input : ProductTypes.ProductInput = {
        name;
        slug;
        description = desc;
        shortDescription = shortDesc;
        images = [];
        variants = variants30_50_100(8900, 14900, 24900);
        fragranceNotes;
        category = "Perfume";
        tags = ["luxury", "arabic", "premium"];
        featured;
        bestseller;
        limitedEdition;
        gender;
        fragranceFamily;
        scheduledLaunchAt = null;
        seoTitle = name # " | RUTBA Luxury Perfume";
        seoDescription = shortDesc;
      };
      ignore ProductLib.createProduct(products, counters, input);
    };

    seedState.seeded := true;
    "Seeded 6 sample RUTBA perfumes successfully";
  };
};
