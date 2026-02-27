import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Order "mo:core/Order";
import List "mo:core/List";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";

actor {
  type Category = {
    #jerseys;
    #shoes;
    #trackSuits;
    #accessories;
  };

  type Product = {
    id : Nat;
    name : Text;
    category : Category;
    price : Nat;
    description : Text;
    imageUrl : Text;
    stockCount : Nat;
  };

  type OrderItem = {
    productId : Nat;
    quantity : Nat;
  };

  type CustomerInfo = {
    name : Text;
    email : Text;
    address : Text;
  };

  type Order = {
    id : Nat;
    timestamp : Time.Time;
    customerInfo : CustomerInfo;
    items : [OrderItem];
    total : Nat;
  };

  module Product {
    public func compare(p1 : Product, p2 : Product) : Order.Order {
      Nat.compare(p1.id, p2.id);
    };
  };

  var nextOrderId = 1;
  var nextProductId = 13;

  let products = Map.empty<Nat, Product>();
  let orders = Map.empty<Nat, Order>();

  func initializeProducts() {
    let initialProducts : [Product] = [
      { id = 1; name = "Classic Jersey"; category = #jerseys; price = 50_00; description = "High-quality cotton jersey"; imageUrl = "https://dz2gydt6cr2c1.cloudfront.net/sites/default/files/lp-images/american-giant-classic-crew.jpg"; stockCount = 100 },
      { id = 2; name = "Running Shoes"; category = #shoes; price = 120_00; description = "Lightweight running shoes"; imageUrl = "https://dz2gydt6cr2c1.cloudfront.net/sites/default/files/lp-images/Reebok.jpg"; stockCount = 50 },
      { id = 3; name = "Track Suit"; category = #trackSuits; price = 80_00; description = "Breathable track suit"; imageUrl = "https://dz2gydt6cr2c1.cloudfront.net/sites/default/files/lp-images/american-giant-classic-crew.jpg"; stockCount = 30 },
      { id = 4; name = "Wristbands"; category = #accessories; price = 10_00; description = "Absorbent wristbands"; imageUrl = "https://dz2gydt6cr2c1.cloudfront.net/sites/default/files/lp-images/american-giant-classic-crew.jpg"; stockCount = 200 },
      { id = 5; name = "Pro Jersey"; category = #jerseys; price = 70_00; description = "Professional grade jersey"; imageUrl = "https://dz2gydt6cr2c1.cloudfront.net/sites/default/files/lp-images/american-giant-classic-crew.jpg"; stockCount = 80 },
      { id = 6; name = "Basketball Shoes"; category = #shoes; price = 150_00; description = "High-top basketball shoes"; imageUrl = "https://dz2gydt6cr2c1.cloudfront.net/sites/default/files/lp-images/Reebok.jpg"; stockCount = 40 },
      { id = 7; name = "Winter Track Suit"; category = #trackSuits; price = 100_00; description = "Insulated track suit"; imageUrl = "https://dz2gydt6cr2c1.cloudfront.net/sites/default/files/lp-images/american-giant-classic-crew.jpg"; stockCount = 20 },
      { id = 8; name = "Headbands"; category = #accessories; price = 12_00; description = "Comfortable headbands"; imageUrl = "https://dz2gydt6cr2c1.cloudfront.net/sites/default/files/lp-images/american-giant-classic-crew.jpg"; stockCount = 150 },
      { id = 9; name = "Training Jersey"; category = #jerseys; price = 55_00; description = "Durable training jersey"; imageUrl = "https://dz2gydt6cr2c1.cloudfront.net/sites/default/files/lp-images/american-giant-classic-crew.jpg"; stockCount = 90 },
      { id = 10; name = "Casual Shoes"; category = #shoes; price = 90_00; description = "Stylish casual shoes"; imageUrl = "https://dz2gydt6cr2c1.cloudfront.net/sites/default/files/lp-images/Reebok.jpg"; stockCount = 60 },
      { id = 11; name = "Summer Track Suit"; category = #trackSuits; price = 70_00; description = "Lightweight summer suit"; imageUrl = "https://dz2gydt6cr2c1.cloudfront.net/sites/default/files/lp-images/american-giant-classic-crew.jpg"; stockCount = 25 },
      { id = 12; name = "Sports Gloves"; category = #accessories; price = 25_00; description = "Grip-enhanced gloves"; imageUrl = "https://dz2gydt6cr2c1.cloudfront.net/sites/default/files/lp-images/american-giant-classic-crew.jpg"; stockCount = 120 },
    ];

    for (product in initialProducts.values()) {
      products.add(product.id, product);
    };
  };

  initializeProducts();

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public query ({ caller }) func getProductsByCategory(category : Category) : async [Product] {
    let filtered = List.empty<Product>();
    for ((_, product) in products.entries()) {
      if (product.category == category) {
        filtered.add(product);
      };
    };
    filtered.toArray().sort();
  };

  public shared ({ caller }) func placeOrder(customerInfo : CustomerInfo, items : [OrderItem]) : async Nat {
    // Validate stock availability and calculate total
    var total = 0;
    for (item in items.values()) {
      let product = switch (products.get(item.productId)) {
        case (null) {
          Runtime.trap("Product " # item.productId.toText() # " not found");
        };
        case (?p) { p };
      };

      if (product.stockCount < item.quantity) {
        Runtime.trap("Insufficient stock for " # product.name);
      };

      total += product.price * item.quantity;
    };

    // Update stock counts
    for (item in items.values()) {
      switch (products.get(item.productId)) {
        case (?product) {
          let updatedProduct = {
            id = product.id;
            name = product.name;
            category = product.category;
            price = product.price;
            description = product.description;
            imageUrl = product.imageUrl;
            stockCount = product.stockCount - item.quantity;
          };
          products.add(item.productId, updatedProduct);
        };
        case (null) {};
      };
    };

    let order : Order = {
      id = nextOrderId;
      timestamp = Time.now();
      customerInfo;
      items;
      total;
    };

    orders.add(nextOrderId, order);
    nextOrderId += 1;
    order.id;
  };

  public query ({ caller }) func getProduct(productId : Nat) : async ?Product {
    products.get(productId);
  };

  public query ({ caller }) func getOrder(orderId : Nat) : async ?Order {
    orders.get(orderId);
  };

  public query ({ caller }) func getAllOrders() : async [Order] {
    orders.values().toArray();
  };
};
