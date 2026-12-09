import React, { useMemo, useState } from "react";
import logoImage from "../images/Groceries/logo/log.jpg";
import {
  GROCERY_CATEGORIES as CATEGORIES,
  GROCERY_PRODUCTS as PRODUCTS,
} from "./products.js";

const WHATSAPP_NUMBER = "919180352210"; // India country code + number
const CUSTOMER_PHONE_STORAGE_KEY = "gotnic-customer-phone";
const CUSTOMER_NAME_STORAGE_KEY = "gotnic-customer-name";
const CUSTOMER_ADDRESS_STORAGE_KEY = "gotnic-customer-address";
const FREE_DELIVERY_THRESHOLD = 300;
const DELIVERY_FEE = 25;
const SHOP_ADDRESS = "Local delivery available in your neighbourhood";
const SNACK_CATEGORY = "Biscuits, Snacks & Chocolates";
const RELATED_CATEGORIES = {
  [SNACK_CATEGORY]: ["Tea, Coffee & Beverages", "Instant Food & Sauces"],
  "Tea, Coffee & Beverages": [SNACK_CATEGORY, "Dairy & Bakery"],
  "Instant Food & Sauces": [SNACK_CATEGORY, "Tea, Coffee & Beverages"],
  "Fruits & Vegetables": ["Cooking Essentials", "Dairy & Bakery"],
  "Rice, Atta & Grains": ["Dal & Pulses", "Cooking Essentials"],
  "Dal & Pulses": ["Rice, Atta & Grains", "Cooking Essentials"],
  "Cooking Essentials": ["Spices & Masala", "Fruits & Vegetables"],
  "Dairy & Bakery": ["Tea, Coffee & Beverages", SNACK_CATEGORY],
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const isSearching = search.trim() !== "";
  const [customerName, setCustomerName] = useState(
    () => localStorage.getItem(CUSTOMER_NAME_STORAGE_KEY) || "",
  );
  const [customerAddress, setCustomerAddress] = useState(
    () => localStorage.getItem(CUSTOMER_ADDRESS_STORAGE_KEY) || "",
  );
  const [cart, setCart] = useState({}); // id -> qty
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toast, setToast] = useState("");

  const visibleProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        term !== "" || activeCategory === "All" || product.category === activeCategory;
      const matchesSearch =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    }).sort((first, second) => {
      if (term || activeCategory !== "All") return 0;
      const firstIsSnack = first.category === SNACK_CATEGORY;
      const secondIsSnack = second.category === SNACK_CATEGORY;
      return Number(secondIsSnack) - Number(firstIsSnack);
    });
  }, [activeCategory, search]);

  const recommendedProducts = useMemo(() => {
    if (!isSearching || visibleProducts.length === 0) return [];

    const matchedIds = new Set(visibleProducts.map((product) => product.id));
    const categories = [...new Set(visibleProducts.map((product) => product.category))];
    const recommendationCategories = categories.flatMap((category) => [
      category,
      ...(RELATED_CATEGORIES[category] || []),
    ]);

    const candidates = recommendationCategories
      .flatMap((category) => PRODUCTS.filter(
        (product) => product.category === category && !matchedIds.has(product.id),
      ));

    return [...new Map(candidates.map((product) => [product.id, product])).values()].slice(0, 4);
  }, [isSearching, visibleProducts]);

  const featuredProducts = useMemo(
    () => PRODUCTS.filter((product) => product.category === SNACK_CATEGORY).slice(0, 4),
    []
  );

  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const product = PRODUCTS.find((p) => p.id === id);
        return { ...product, qty };
      });
  }, [cart]);

  const totalItems = cartItems.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cartItems.reduce((sum, i) => sum + i.qty * i.price, 0);
  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : DELIVERY_FEE;
  const grandTotal = subtotal + deliveryFee;

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 1800);
  }

  function updateQty(id, delta) {
    setCart((prev) => {
      const next = { ...prev };
      const current = next[id] || 0;
      const updated = Math.max(0, current + delta);
      if (updated === 0) {
        delete next[id];
      } else {
        next[id] = updated;
      }
      return next;
    });
  }

  function addToCart(product) {
      if (product.price <= 0) {
        showToast("This item is not available until its price is set");
        return;
      }
    updateQty(product.id, 1);
    showToast(`${product.name} added to cart`);
  }

  function updateCustomerName(name) {
    setCustomerName(name);
    localStorage.setItem(CUSTOMER_NAME_STORAGE_KEY, name);
  }

  function updateCustomerAddress(address) {
    setCustomerAddress(address);
    localStorage.setItem(CUSTOMER_ADDRESS_STORAGE_KEY, address);
  }

  return (
    <div>
      <Header
        totalItems={totalItems}
        onCartClick={() => setDrawerOpen(true)}
        search={search}
        onSearchChange={setSearch}
        customerName={customerName}
        customerAddress={customerAddress}
      />

      <main className="storefront">
        {!isSearching && (
          <>
            <section className="hero">
              <div className="hero-copy">
                <span className="eyebrow">YOUR NEIGHBOURHOOD SNACK STOP</span>
                <h1>Snack time.<br /><span>Sorted.</span></h1>
                <p>Crunchy chips, favourite biscuits and little treats — delivered right to your door.</p>
                <button className="hero-cta" onClick={() => document.getElementById("snack-favourites")?.scrollIntoView({ behavior: "smooth" })}>
                  Find your favourites <span aria-hidden="true">→</span>
                </button>
              </div>
              <div className="hero-art snack-hero-art">
                <div className="snack-hero-glow" aria-hidden="true" />
                {featuredProducts.slice(0, 3).map((product, index) => (
                  <div className={`hero-snack-card hero-snack-card-${index + 1}`} key={product.id}>
                    <img src={product.img} alt={product.name} />
                    <span>{product.name}</span>
                  </div>
                ))}
                <div className="hero-delivery"><span>⚡</span><div><strong>Quick & easy</strong><small>Good snacks, close by</small></div></div>
              </div>
            </section>

            <div className="delivery-strip">
              <span>✦</span> Your snack break, delivered <i /> Free delivery over ₹{FREE_DELIVERY_THRESHOLD} <i /> Easy WhatsApp ordering
            </div>

            <section className="quick-picks" id="snack-favourites">
              <div className="section-heading">
                <div><span className="eyebrow">A LITTLE JOY IN EVERY BITE</span><h2>Snack-time favourites</h2></div>
                <button className="text-link" onClick={() => {
                  setActiveCategory(SNACK_CATEGORY);
                  document.getElementById("product-list")?.scrollIntoView({ behavior: "smooth" });
                }}>Shop all snacks <span aria-hidden="true">→</span></button>
              </div>
              <div className="product-grid">
                {featuredProducts.map((product) => (
                  <ProductCard
                    key={`featured-${product.id}`}
                    product={product}
                    qty={cart[product.id] || 0}
                    onAdd={() => addToCart(product)}
                    onInc={() => updateQty(product.id, 1)}
                    onDec={() => updateQty(product.id, -1)}
                  />
                ))}
              </div>
            </section>

            <section className="category-section" id="shop-by-category">
              <div className="section-heading">
                <div><span className="eyebrow">SNACKS FIRST, GOODNESS ALWAYS</span><h2>Shop by category</h2></div>
                <button className="text-link" onClick={() => setActiveCategory("All")}>View everything <span aria-hidden="true">→</span></button>
              </div>
              <div className="category-grid">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    className={`category-card category-${categoryClass(category)} ${activeCategory === category ? "selected" : ""}`}
                    onClick={() => {
                      setActiveCategory(category);
                      document.getElementById("product-list")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    <span className="category-icon" aria-hidden="true">{CATEGORY_ICONS[category]}</span>
                    <span className="category-label">{category}</span>
                    <span className="category-count">{PRODUCTS.filter((product) => product.category === category).length} picks</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="feature-banner">
              <div className="feature-copy">
                <span className="eyebrow">GOOD TIMES, GOOD SNACKS</span>
                <h2>A little treat<br />goes a long way.</h2>
                <p>Stock up on biscuits, crunchy chips and teatime favourites from your local store.</p>
                <button className="feature-cta" onClick={() => {
                  setActiveCategory(SNACK_CATEGORY);
                  setSearch("");
                  document.getElementById("product-list")?.scrollIntoView({ behavior: "smooth" });
                }}>Browse snack favourites <span aria-hidden="true">→</span></button>
              </div>
              <div className="feature-art" aria-hidden="true">
                {featuredProducts.slice(1, 4).map((product) => (
                  <span key={product.id}><img src={product.img} alt="" /></span>
                ))}
              </div>
            </section>
          </>
        )}

        <section className="products-section" id="product-list">
          <div className="section-heading product-heading">
            <div>
              <span className="eyebrow">{search ? "SEARCH RESULTS" : activeCategory === "All" ? "SNACKS UP FRONT" : "FRESH FROM THE SHELVES"}</span>
              <h2>{search ? `Results for “${search}”` : activeCategory === "All" ? "Popular right now" : activeCategory}</h2>
            </div>
            <label className="select-wrap">
              <span className="sr-only">Filter products by category</span>
              <select value={activeCategory} onChange={(event) => setActiveCategory(event.target.value)}>
                <option value="All">All categories</option>
                {CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
            </label>
          </div>
          {visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  qty={cart[product.id] || 0}
                  onAdd={() => addToCart(product)}
                  onInc={() => updateQty(product.id, 1)}
                  onDec={() => updateQty(product.id, -1)}
                />
              ))}
            </div>
          ) : (
            <div className="no-results"><span>🔎</span><h3>No matching items yet</h3><p>Try another search or browse all categories.</p><button onClick={() => { setSearch(""); setActiveCategory("All"); }}>Show all products</button></div>
          )}
        </section>

        {isSearching && recommendedProducts.length > 0 && (
          <section className="recommendations-section" aria-label="Recommended products">
            <div className="section-heading">
              <div>
                <span className="eyebrow">BASED ON YOUR SEARCH</span>
                <h2>You might also like</h2>
              </div>
            </div>
            <div className="product-grid">
              {recommendedProducts.map((product) => (
                <ProductCard
                  key={`recommended-${product.id}`}
                  product={product}
                  qty={cart[product.id] || 0}
                  onAdd={() => addToCart(product)}
                  onInc={() => updateQty(product.id, 1)}
                  onDec={() => updateQty(product.id, -1)}
                />
              ))}
            </div>
          </section>
        )}

      </main>

      {!isSearching && (
        <div className="footer-shop">
          <strong>GotNic</strong> brings everyday goodness to your doorstep.
          <br />
          📍 {SHOP_ADDRESS}
        </div>
      )}

      {totalItems > 0 && !drawerOpen && (
        <div className="floating-bar">
          <span>{totalItems} item{totalItems > 1 ? "s" : ""} · ₹{subtotal}</span>
          <button onClick={() => setDrawerOpen(true)}>View Cart</button>
        </div>
      )}

      {drawerOpen && !checkoutOpen && (
        <CartDrawer
          cartItems={cartItems}
          subtotal={subtotal}
          deliveryFee={deliveryFee}
          grandTotal={grandTotal}
          onInc={(id) => updateQty(id, 1)}
          onDec={(id) => updateQty(id, -1)}
          onClose={() => setDrawerOpen(false)}
          onCheckout={() => setCheckoutOpen(true)}
        />
      )}

      {checkoutOpen && (
        <CheckoutDrawer
          cartItems={cartItems}
          subtotal={subtotal}
          deliveryFee={deliveryFee}
          grandTotal={grandTotal}
          customerName={customerName}
          customerAddress={customerAddress}
          onCustomerNameChange={updateCustomerName}
          onCustomerAddressChange={updateCustomerAddress}
          onBack={() => setCheckoutOpen(false)}
          onClose={() => {
            setCheckoutOpen(false);
            setDrawerOpen(false);
          }}
          onOrderPlaced={() => {
            setCart({});
          }}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

const CATEGORY_ICONS = {
  "Rice, Atta & Grains": "🌾",
  "Dal & Pulses": "🫘",
  "Cooking Essentials": "🫒",
  "Spices & Masala": "🌶️",
  "Dairy & Bakery": "🥛",
  "Biscuits, Snacks & Chocolates": "🍿",
  "Instant Food & Sauces": "🍜",
  "Tea, Coffee & Beverages": "☕",
  "Personal Care": "🧴",
  "Household Cleaning": "🧹",
  "Pooja & Household": "🪔",
  "Fruits & Vegetables": "🥬",
};

function categoryClass(category) {
  return category.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "");
}

function Header({ totalItems, onCartClick, search, onSearchChange, customerName, customerAddress }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-top">
          <a className="brand" href="#" aria-label="GotNic home">
            <img className="brand-logo" src={logoImage} alt="" />
            <span className="brand-name">Got<span>Nic</span><small>GOOD THINGS, CLOSE BY</small></span>
          </a>
          <div className="location-block">
            <span className="location-icon">⌖</span>
            <span>
              <small>{customerName.trim() ? "WELCOME BACK" : "DELIVERING TO"}</small>
              <strong className={customerName.trim() ? "customer-name" : ""} title={customerName || customerAddress || "Your neighbourhood"}>
                {customerName.trim() || customerAddress || "Your neighbourhood"}
              </strong>
              {customerName.trim() && customerAddress && (
                <small className="location-address" title={customerAddress}>⌖ {customerAddress}</small>
              )}
            </span>
            <span className="location-chevron">⌄</span>
          </div>
          <button className="cart-btn" onClick={onCartClick} aria-label={`Open cart, ${totalItems} items`}>
            <span className="cart-icon">♧</span><span className="cart-label">Cart</span>
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </button>
        </div>
        <label className="search-box">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search snacks, biscuits, chips and more..."
            aria-label="Search products"
          />
          <span className="search-shortcut">SEARCH</span>
        </label>
      </div>
    </header>
  );
}

function ProductCard({ product, qty, onAdd, onInc, onDec }) {
  const isAvailable = product.price > 0;

  return (
    <div className="product-card">
      {product.emoji ? (
        <div className="product-img product-symbol" role="img" aria-label={product.name}>{product.emoji}</div>
      ) : product.img ? (
        <img className="product-img" src={product.img} alt={product.name} loading="lazy" />
      ) : (
        <div className="product-img" aria-hidden="true" />
      )}
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <div className="product-name">{product.name}</div>
        <div className="product-unit">per {product.unit}</div>
        <div className="product-price">{isAvailable ? `₹${product.price}` : "Price not set"}</div>
        <div className="product-footer">
          {qty === 0 ? (
            <button className="add-btn" onClick={onAdd} disabled={!isAvailable}>
              {isAvailable ? "Add" : "Unavailable"}
            </button>
          ) : (
            <div className="qty-control">
              <button onClick={onDec}>−</button>
              <span>{qty}</span>
              <button onClick={onInc}>+</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CartDrawer({
  cartItems,
  subtotal,
  deliveryFee,
  grandTotal,
  onInc,
  onDec,
  onClose,
  onCheckout,
}) {
  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className="drawer">
        <div className="drawer-header">
          <h2>Your Cart</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="drawer-body">
          {cartItems.length === 0 ? (
            <div className="empty-cart">Your cart is empty. Add some items to get started!</div>
          ) : (
            cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                {item.emoji ? (
                  <span className="cart-item-emoji" role="img" aria-label={item.name}>{item.emoji}</span>
                ) : item.img ? (
                  <img src={item.img} alt={item.name} />
                ) : (
                  <div className="cart-item-image-placeholder" aria-hidden="true" />
                )}
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">
                    ₹{item.price} x {item.qty} = ₹{item.price * item.qty}
                  </div>
                </div>
                <div className="qty-control">
                  <button onClick={() => onDec(item.id)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => onInc(item.id)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>
        {cartItems.length > 0 && (
          <div className="drawer-footer">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>₹{grandTotal}</span>
            </div>
            {deliveryFee > 0 && (
              <div className="delivery-note">
                Add items worth ₹{FREE_DELIVERY_THRESHOLD - subtotal} more for free delivery.
              </div>
            )}
            <button className="checkout-btn" onClick={onCheckout}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}

function CheckoutDrawer({
  cartItems,
  subtotal,
  deliveryFee,
  grandTotal,
  customerName: name,
  customerAddress: address,
  onCustomerNameChange: setName,
  onCustomerAddressChange: setAddress,
  onBack,
  onClose,
  onOrderPlaced,
}) {
  const [phone, setPhone] = useState(
    () => localStorage.getItem(CUSTOMER_PHONE_STORAGE_KEY) || "",
  );
  const [errors, setErrors] = useState({});
  const [placed, setPlaced] = useState(false);

  function validate() {
    const errs = {};
    if (!name.trim()) errs.name = "Please enter your name";
    if (!phone.trim() || !/^[0-9]{10}$/.test(phone.trim())) {
      errs.phone = "Please enter a valid 10-digit phone number";
    }
    if (!address.trim()) errs.address = "Please enter your delivery address";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function placeOrder() {
    if (!validate()) return;

    const lines = [
      `*New Order - GotNic*`,
      ``,
      `*Customer:* ${name.trim()}`,
      `*Phone:* ${phone.trim()}`,
      `*Address:* ${address.trim()}`,
      ``,
      `*Items:*`,
      ...cartItems.map((i) => `- ${i.name} x ${i.qty} (${i.unit}) = ₹${i.price * i.qty}`),
      ``,
      `Subtotal: ₹${subtotal}`,
      `Delivery Fee: ${deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}`,
      `*Total: ₹${grandTotal}*`,
      ``,
      `Payment: Cash on Delivery or UPI (to be confirmed on WhatsApp)`,
    ];

    const message = encodeURIComponent(lines.join("\n"));
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(url, "_blank");
    setPlaced(true);
    onOrderPlaced();
  }

  if (placed) {
    return (
      <>
        <div className="overlay" onClick={onClose} />
        <div className="drawer">
          <div className="drawer-header">
            <h2>Order Sent</h2>
            <button className="close-btn" onClick={onClose}>
              ×
            </button>
          </div>
          <div className="drawer-body">
            <div className="empty-cart">
              ✅ Your order details have been opened in WhatsApp. Please tap send there to notify
              GotNic. The owner will confirm your order and delivery.
            </div>
          </div>
          <div className="drawer-footer">
            <button className="checkout-btn" onClick={onClose}>
              Done
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className="drawer">
        <div className="drawer-header">
          <h2>Checkout</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="drawer-body">
          <button className="back-link" onClick={onBack}>
            ← Back to cart
          </button>

          <div className="payment-note">
            💰 Payment is Cash on Delivery, or UPI — arranged with the owner over WhatsApp after
            your order is confirmed. No online payment is required now.
          </div>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Priya Sharma"
            />
            {errors.name && <div className="error-text">{errors.name}</div>}
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                const nextPhone = e.target.value.replace(/[^0-9]/g, "");
                setPhone(nextPhone);
                localStorage.setItem(CUSTOMER_PHONE_STORAGE_KEY, nextPhone);
              }}
              placeholder="10-digit mobile number"
              maxLength={10}
            />
            {errors.phone && <div className="error-text">{errors.phone}</div>}
          </div>

          <div className="form-group">
            <label>Delivery Address</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House no, street, landmark"
            />
            <div className="saved-note">Address is saved on this device as you type.</div>
            {errors.address && <div className="error-text">{errors.address}</div>}
          </div>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          <div className="summary-row">
            <span>Delivery Fee</span>
            <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>₹{grandTotal}</span>
          </div>
        </div>
        <div className="drawer-footer">
          <button className="checkout-btn" onClick={placeOrder}>
            Send Order on WhatsApp
          </button>
        </div>
      </div>
    </>
  );
}
