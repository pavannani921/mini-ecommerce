const products = [
  { id: "sun-mug", name: "Sunday mug", category: "Home", description: "Hand-finished stoneware · 12 oz", price: 24, emoji: "☕", background: "#e9e3d4", color: "#f7f0e2", tag: "BEST SELLER", image: "https://images.pexels.com/photos/6754875/pexels-photo-6754875.jpeg?auto=compress&w=800", imageAlt: "Handmade black ceramic mug beside pottery on a table" },
  { id: "little-vase", name: "Little bud vase", category: "Home", description: "Textured ceramic · 5 in", price: 32, emoji: "✿", background: "#e9dfd7", color: "#c18368", tag: "HAND FINISHED", image: "https://images.pexels.com/photos/7119222/pexels-photo-7119222.jpeg?auto=compress&w=800", imageAlt: "Two handcrafted ceramic vases with textured patterns" },
  { id: "soft-tote", name: "Market day tote", category: "Accessories", description: "Heavyweight cotton canvas", price: 28, emoji: "♧", background: "#e5e8dc", color: "#75856a", tag: "EVERYDAY", image: "https://images.pexels.com/photos/34800392/pexels-photo-34800392/free-photo-of-book-and-tote-bag-on-a-stone-surface-outdoors.jpeg?auto=compress&w=800", imageAlt: "Canvas tote bag and book on a stone surface" },
  { id: "daily-journal", name: "The daily journal", category: "Paper goods", description: "Linen cover · 160 unruled pages", price: 18, emoji: "▤", background: "#e8e2d9", color: "#d1b594", tag: "NEW HERE", image: "https://images.pexels.com/photos/41403841/pexels-photo-41403841/free-photo-of-open-journal-with-pen-on-a-table.jpeg?auto=compress&w=800", imageAlt: "Open journal and green pen on a table" },
  { id: "cloud-candle", name: "Cloud nine candle", category: "Home", description: "Cedar, citrus & a clear mind · 8 oz", price: 36, emoji: "♨", background: "#ece4d9", color: "#e7d6b7", tag: "SMALL BATCH", image: "https://images.pexels.com/photos/7004676/pexels-photo-7004676.jpeg?auto=compress&w=800", imageAlt: "Amber glass candles arranged on a wooden slice" },
  { id: "weekend-socks", name: "Weekend socks", category: "Accessories", description: "Soft cotton blend · One size", price: 16, emoji: "〰", background: "#e4e6e9", color: "#aebac4", tag: "", image: "https://images.pexels.com/photos/5746086/pexels-photo-5746086.jpeg?auto=compress&w=800", imageAlt: "Folded cotton t-shirt and a pair of socks" },
  { id: "sunny-print", name: "A sunny little print", category: "Paper goods", description: "Botanical art print · 8 × 10 in", price: 22, emoji: "☼", background: "#eee5d5", color: "#db9a67", tag: "FEEL-GOOD ART", image: "https://images.pexels.com/photos/11774231/pexels-photo-11774231.jpeg?auto=compress&w=800", imageAlt: "Framed cyanotype prints and abstract line art" },
  { id: "slow-pour", name: "Slow pour carafe", category: "Home", description: "Handblown glass · 1 litre", price: 42, emoji: "♧", background: "#dce5df", color: "#b1c6b8", tag: "", image: "https://images.pexels.com/photos/16966950/pexels-photo-16966950/free-photo-of-lemonade-in-a-glass-carafe.jpeg?auto=compress&w=800", imageAlt: "Clear glass carafe filled with lemon and mint water" },
  { id: "pocket-comb", name: "Pocket comb", category: "Accessories", description: "Smooth bamboo · Travel size", price: 14, emoji: "≋", background: "#e9e1d8", color: "#c89c72", tag: "UNDER $20", image: "https://images.pexels.com/photos/15694771/pexels-photo-15694771/free-photo-of-bamboo-comb-and-stem-with-leaves.jpeg?auto=compress&w=800", imageAlt: "Bamboo comb and eucalyptus leaves on a light surface" },
  { id: "morning-mug", name: "Morning coffee mug", category: "Mugs", description: "Glazed ceramic · 14 oz", price: 26, emoji: "☕", background: "#eadcc8", color: "#c98d67", tag: "NEW", image: "https://images.pexels.com/photos/585753/pexels-photo-585753.jpeg?auto=compress&w=800", imageAlt: "Coffee mug filled with a warm drink" },
  { id: "daily-cup", name: "Daily ceramic cup", category: "Mugs", description: "Speckled stoneware · 10 oz", price: 20, emoji: "☕", background: "#e7e0d3", color: "#9c8068", tag: "", image: "https://images.pexels.com/photos/1207918/pexels-photo-1207918.jpeg?auto=compress&w=800", imageAlt: "Ceramic cup on a table" },
  { id: "travel-tumbler", name: "Travel tumbler", category: "Mugs", description: "Insulated stainless steel · 16 oz", price: 34, emoji: "♨", background: "#dde4df", color: "#7e9384", tag: "Bestseller", image: "https://images.pexels.com/photos/3735641/pexels-photo-3735641.jpeg?auto=compress&w=800", imageAlt: "Reusable travel tumbler" },
  { id: "essential-tee", name: "Essential cotton tee", category: "Shirts", description: "Soft heavyweight cotton", price: 30, emoji: "T", background: "#e7e5df", color: "#c8c4ba", tag: "CORE ITEM", image: "https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&w=800", imageAlt: "Plain cotton t-shirt" },
  { id: "linen-shirt", name: "Relaxed linen shirt", category: "Shirts", description: "Breathable linen blend", price: 48, emoji: "▰", background: "#ebe4d7", color: "#d5bca0", tag: "NEW", image: "https://images.pexels.com/photos/769749/pexels-photo-769749.jpeg?auto=compress&w=800", imageAlt: "Relaxed casual shirt" },
  { id: "weekend-overshirt", name: "Weekend overshirt", category: "Shirts", description: "Brushed cotton twill", price: 58, emoji: "▰", background: "#dde3dc", color: "#87967f", tag: "", image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&w=800", imageAlt: "Overshirt and casual clothing" },
  { id: "classic-jeans", name: "Classic straight jeans", category: "Pants", description: "Mid-weight denim · Regular fit", price: 64, emoji: "⌇", background: "#dde5e7", color: "#788d9a", tag: "BEST SELLER", image: "https://images.pexels.com/photos/1082529/pexels-photo-1082529.jpeg?auto=compress&w=800", imageAlt: "Classic blue jeans" },
  { id: "comfort-joggers", name: "Comfort joggers", category: "Pants", description: "Soft brushed cotton · Relaxed fit", price: 44, emoji: "⌇", background: "#e3e2dc", color: "#9d9b91", tag: "", image: "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&w=800", imageAlt: "Casual jogger pants" },
  { id: "linen-pants", name: "Everyday linen pants", category: "Pants", description: "Lightweight linen · Easy fit", price: 52, emoji: "⌇", background: "#eee7da", color: "#bcaa8e", tag: "LIMITED", image: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&w=800", imageAlt: "Light linen pants" },
  { id: "cloud-sweatshirt", name: "Cloud sweatshirt", category: "Clothing", description: "Cozy brushed fleece · Unisex", price: 54, emoji: "▰", background: "#e8e4dc", color: "#b7b0a3", tag: "NEW HERE", image: "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&w=800", imageAlt: "Soft everyday sweatshirt" },
  { id: "canvas-sneakers", name: "Everyday canvas sneakers", category: "Shoes", description: "Canvas upper · Cushioned sole", price: 68, emoji: "◒", background: "#e7e8e2", color: "#bec2b5", tag: "NEW", image: "https://images.pexels.com/photos/267301/pexels-photo-267301.jpeg?auto=compress&w=800", imageAlt: "Casual canvas sneakers" },
  { id: "ribbed-beanie", name: "Ribbed everyday beanie", category: "Clothing", description: "Soft recycled knit · One size", price: 22, emoji: "◡", background: "#e4e1d9", color: "#a79e90", tag: "UNDER $25", image: "https://images.pexels.com/photos/1138721/pexels-photo-1138721.jpeg?auto=compress&w=800", imageAlt: "Warm ribbed knit beanie" },
  { id: "gold-hoops", name: "Golden hoops", category: "Jewelry", description: "Lightweight gold-tone hoops", price: 38, emoji: "◯", background: "#eee4d1", color: "#c99d55", tag: "BEST SELLER", image: "https://images.pexels.com/photos/12194386/pexels-photo-12194386.jpeg?auto=compress&w=800", imageAlt: "Gold hoop earrings" },
  { id: "silver-necklace", name: "Silver pendant necklace", category: "Jewelry", description: "Recycled silver · Adjustable chain", price: 46, emoji: "◊", background: "#e5e7e5", color: "#aab1b0", tag: "NEW", image: "https://images.pexels.com/photos/10983783/pexels-photo-10983783.jpeg?auto=compress&w=800", imageAlt: "Simple silver pendant necklace" },
  { id: "woven-bracelet", name: "Woven friendship bracelet", category: "Jewelry", description: "Cotton cord · Handmade", price: 18, emoji: "〰", background: "#eadfd2", color: "#ba956f", tag: "", image: "https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&w=800", imageAlt: "Handmade colorful bracelet" },
  { id: "minimal-watch", name: "Minimal everyday watch", category: "Accessories", description: "Leather strap · Quartz movement", price: 72, emoji: "◷", background: "#e5dfd5", color: "#9d7d62", tag: "FAVORITE", image: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&w=800", imageAlt: "Minimal wristwatch" },
  { id: "abstract-print", name: "Abstract color painting", category: "Paintings", description: "Fine art print · 12 × 16 in", price: 42, emoji: "▧", background: "#ecdccd", color: "#d77c64", tag: "ART EDIT", image: "https://images.pexels.com/photos/1269968/pexels-photo-1269968.jpeg?auto=compress&w=800", imageAlt: "Colorful abstract painting" },
  { id: "landscape-print", name: "Quiet landscape painting", category: "Paintings", description: "Archival print · 16 × 20 in", price: 58, emoji: "◫", background: "#dde5d8", color: "#7f987e", tag: "LIMITED", image: "https://images.pexels.com/photos/1566909/pexels-photo-1566909.jpeg?auto=compress&w=800", imageAlt: "Framed landscape painting" },
  { id: "botanical-print", name: "Botanical wall painting", category: "Paintings", description: "Giclée print · 11 × 14 in", price: 36, emoji: "❋", background: "#e4e7da", color: "#83936d", tag: "", image: "https://images.pexels.com/photos/1078983/pexels-photo-1078983.jpeg?auto=compress&w=800", imageAlt: "Botanical painting on a wall" },
  { id: "desk-lamp", name: "Warm desk lamp", category: "Home", description: "Powder-coated metal · LED bulb", price: 76, emoji: "◉", background: "#e9dfca", color: "#c1a45e", tag: "NEW", image: "https://images.pexels.com/photos/1123262/pexels-photo-1123262.jpeg?auto=compress&w=800", imageAlt: "Warm desk lamp" },
  { id: "ceramic-planter", name: "Textured ceramic planter", category: "Home", description: "Hand-glazed ceramic · 6 in", price: 34, emoji: "♧", background: "#dfe5dc", color: "#8e9c80", tag: "HAND FINISHED", image: "https://images.pexels.com/photos/1084199/pexels-photo-1084199.jpeg?auto=compress&w=800", imageAlt: "Plant in a ceramic planter" },
  { id: "canvas-backpack", name: "City canvas backpack", category: "Accessories", description: "Water-resistant canvas · 18 litre", price: 62, emoji: "▰", background: "#dddcd3", color: "#918b7d", tag: "EVERYDAY", image: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&w=800", imageAlt: "Canvas backpack" },
  { id: "leather-wallet", name: "Classic leather wallet", category: "Accessories", description: "Vegetable-tanned leather", price: 40, emoji: "▱", background: "#e5dacb", color: "#a37a56", tag: "", image: "https://images.pexels.com/photos/4452511/pexels-photo-4452511.jpeg?auto=compress&w=800", imageAlt: "Classic leather wallet" },
  { id: "linen-cap", name: "Soft linen cap", category: "Clothing", description: "Lightweight linen · Adjustable", price: 28, emoji: "◡", background: "#e8e3d5", color: "#aea580", tag: "SUMMER EDIT", image: "https://images.pexels.com/photos/984619/pexels-photo-984619.jpeg?auto=compress&w=800", imageAlt: "Soft casual linen cap" },
  { id: "stoneware-bowl", name: "Everyday stoneware bowl", category: "Home", description: "Hand-glazed ceramic · Set of 2", price: 30, emoji: "◡", background: "#e7dfd2", color: "#c5a989", tag: "SET OF 2", image: "https://images.pexels.com/photos/4226896/pexels-photo-4226896.jpeg?auto=compress&w=800", imageAlt: "Neutral ceramic bowls on a table" },
  { id: "cotton-towels", name: "Waffle cotton towels", category: "Home", description: "Organic cotton · Set of 2", price: 26, emoji: "▤", background: "#e6e9e1", color: "#b3bea8", tag: "ORGANIC", image: "https://images.pexels.com/photos/4210372/pexels-photo-4210372.jpeg?auto=compress&w=800", imageAlt: "Folded cotton towels" },
  { id: "glass-water-set", name: "Glass water set", category: "Home", description: "Reusable glass · Carafe and 2 cups", price: 38, emoji: "♧", background: "#dce8e7", color: "#a8c4c0", tag: "GIFT PICK", image: "https://images.pexels.com/photos/6542774/pexels-photo-6542774.jpeg?auto=compress&w=800", imageAlt: "Clear glass carafe and drinking glasses" },
  { id: "espresso-cup-set", name: "Espresso cup set", category: "Mugs", description: "Stackable ceramic · Set of 4", price: 28, emoji: "☕", background: "#e8dfd2", color: "#b28c6a", tag: "SET OF 4", image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&w=800", imageAlt: "Small coffee cups on a table" },
  { id: "striped-shirt", name: "Relaxed striped shirt", category: "Shirts", description: "Breathable cotton · Relaxed fit", price: 42, emoji: "▰", background: "#e1e7e8", color: "#91a6b0", tag: "TRENDING", image: "https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&w=800", imageAlt: "Striped casual shirt" },
  { id: "polo-shirt", name: "Classic pique polo", category: "Shirts", description: "Soft cotton pique · Regular fit", price: 36, emoji: "T", background: "#e5e6df", color: "#9da58b", tag: "", image: "https://images.pexels.com/photos/9558766/pexels-photo-9558766.jpeg?auto=compress&w=800", imageAlt: "Classic polo shirt" },
  { id: "cargo-pants", name: "Utility cargo pants", category: "Pants", description: "Cotton twill · Multiple pockets", price: 56, emoji: "⌇", background: "#e4e3d8", color: "#a4a17f", tag: "UTILITY EDIT", image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&w=800", imageAlt: "Casual cargo pants" },
  { id: "wide-leg-trousers", name: "Wide-leg trousers", category: "Pants", description: "Fluid fabric · High rise", price: 50, emoji: "⌇", background: "#e8e1d7", color: "#b7a792", tag: "NEW", image: "https://images.pexels.com/photos/6764029/pexels-photo-6764029.jpeg?auto=compress&w=800", imageAlt: "Tailored wide-leg trousers" },
  { id: "running-sneakers", name: "Lightweight running shoes", category: "Shoes", description: "Breathable mesh · Cushioned sole", price: 74, emoji: "◒", background: "#e2e8eb", color: "#91a8b7", tag: "SPORT", image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&w=800", imageAlt: "Lightweight running shoes" },
  { id: "leather-sandals", name: "Everyday leather sandals", category: "Shoes", description: "Soft footbed · Adjustable straps", price: 48, emoji: "◒", background: "#eadfd2", color: "#bd9671", tag: "SUMMER PICK", image: "https://images.pexels.com/photos/1445696/pexels-photo-1445696.jpeg?auto=compress&w=800", imageAlt: "Leather sandals" },
  { id: "pearl-studs", name: "Pearl stud earrings", category: "Jewelry", description: "Classic freshwater pearl look", price: 24, emoji: "◯", background: "#ece9df", color: "#d1c9b4", tag: "GIFT PICK", image: "https://images.pexels.com/photos/1413420/pexels-photo-1413420.jpeg?auto=compress&w=800", imageAlt: "Pearl stud earrings" },
  { id: "layered-chain", name: "Layered chain necklace", category: "Jewelry", description: "Gold-tone finish · Two-layer design", price: 32, emoji: "◊", background: "#eee5d5", color: "#c9a665", tag: "TRENDING", image: "https://images.pexels.com/photos/1615934/pexels-photo-1615934.jpeg?auto=compress&w=800", imageAlt: "Layered gold-tone chain necklace" },
  { id: "color-block-art", name: "Color block art print", category: "Paintings", description: "Archival art print · 12 × 16 in", price: 34, emoji: "▧", background: "#efe2d6", color: "#d28d70", tag: "ART EDIT", image: "https://images.pexels.com/photos/1509534/pexels-photo-1509534.jpeg?auto=compress&w=800", imageAlt: "Colorful abstract framed art print" },
  { id: "weekly-planner", name: "Undated weekly planner", category: "Paper goods", description: "Recycled paper · 52-week layout", price: 16, emoji: "▤", background: "#e7e3da", color: "#b6aa94", tag: "STAY ORGANIZED", image: "https://images.pexels.com/photos/6693655/pexels-photo-6693655.jpeg?auto=compress&w=800", imageAlt: "Open weekly planner with a pen" },
  { id: "crossbody-bag", name: "Compact crossbody bag", category: "Accessories", description: "Everyday carry · Adjustable strap", price: 46, emoji: "▰", background: "#e7dfd5", color: "#b18d70", tag: "BEST SELLER", image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&w=800", imageAlt: "Compact crossbody shoulder bag" },
  { id: "sunglasses", name: "Weekend sunglasses", category: "Accessories", description: "UV400 lenses · Lightweight frame", price: 28, emoji: "◉", background: "#e8e3d9", color: "#b4a58c", tag: "SUN EDIT", image: "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&w=800", imageAlt: "Classic sunglasses" },
];

const productsById = new Map(products.map((product) => [product.id, product]));
const cart = new Map();
const wishlistIds = new Set();
let orderHistory = [];
let savedAccountProfile = null;
let currentProfile = null;

try {
  const savedCart = JSON.parse(localStorage.getItem("mightoff-cart") || "{}");
  Object.entries(savedCart).forEach(([id, quantity]) => {
    if (productsById.has(id) && Number(quantity) > 0) cart.set(id, Number(quantity));
  });
  const savedWishlist = JSON.parse(localStorage.getItem("mightoff-wishlist") || "[]");
  if (Array.isArray(savedWishlist)) {
    savedWishlist.forEach((id) => {
      if (productsById.has(id)) wishlistIds.add(id);
    });
  }
  const savedOrders = JSON.parse(localStorage.getItem("mightoff-orders") || "[]");
  if (Array.isArray(savedOrders)) orderHistory = savedOrders;
  const savedProfile = localStorage.getItem("mightoff-account-profile");
  if (savedProfile) {
    const parsedProfile = JSON.parse(savedProfile);
    if (parsedProfile && typeof parsedProfile.name === "string" && typeof parsedProfile.contact === "string") {
      savedAccountProfile = parsedProfile;
    }
  }
  if (localStorage.getItem("mightoff-session") === "active") currentProfile = savedAccountProfile;
} catch {
  wishlistIds.clear();
  orderHistory = [];
  savedAccountProfile = null;
  currentProfile = null;
}
let activeCategory = "Everything";
let searchTerm = "";
let visibleProductCount = 9;
let sortMode = "featured";
let toastTimeout;
let lastFocusedElement;
let searchLoadingTimeout;
let productDetailTimeout;

const productGrid = document.querySelector("#product-grid");
const categoryList = document.querySelector("#category-list");
const productCount = document.querySelector("#product-count");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartFooter = document.querySelector("#cart-footer");
const checkoutModal = document.querySelector("#checkout-modal");
const toast = document.querySelector("#toast");
const categories = ["Everything", ...new Set(products.map((product) => product.category))];

function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}

function saveCart() {
  localStorage.setItem("mightoff-cart", JSON.stringify(Object.fromEntries(cart)));
}

function saveWishlist() {
  localStorage.setItem("mightoff-wishlist", JSON.stringify([...wishlistIds]));
  document.querySelector("#wishlist-count").textContent = wishlistIds.size;
}

function normalizeContact(contact) {
  return contact.includes("@") ? contact.trim().toLowerCase() : contact.replace(/\D/g, "");
}

function showSavedList(type) {
  const modal = document.querySelector("#lists-modal");
  const title = document.querySelector("#lists-title");
  const eyebrow = document.querySelector("#lists-eyebrow");
  const list = document.querySelector("#saved-list");
  const isOrders = type === "orders";

  title.textContent = isOrders ? "Your orders" : "Your wishlist";
  eyebrow.textContent = isOrders ? "Order history" : "Saved for later";

  if (isOrders) {
    list.innerHTML = orderHistory.length
      ? [...orderHistory].reverse().map((order) => `
        <article class="order-list-item">
          <div class="order-list-heading"><span>Order ${order.id}</span><span>${new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(new Date(order.date))}</span></div>
          <div class="order-list-products">${order.items.map((item) => `${item.name} × ${item.quantity}`).join("<br>")}</div>
          <div class="order-list-heading"><span>Demo order placed</span><span class="order-list-total">${formatPrice(order.total)}</span></div>
        </article>
      `).join("")
      : `<p class="saved-list-empty">Your placed demo orders will appear here.</p>`;
  } else {
    const savedProducts = [...wishlistIds].map((id) => productsById.get(id)).filter(Boolean);
    list.innerHTML = savedProducts.length
      ? savedProducts.map((product) => `
        <article class="saved-list-item">
          <img class="saved-list-image" src="${product.image}" alt="${product.imageAlt}" />
          <div><h3 class="saved-list-name">${product.name}</h3><p class="saved-list-detail">${product.category} · ${formatPrice(product.price * 83)}</p></div>
          <div class="saved-list-actions">
            <button class="saved-list-action" type="button" data-saved-add="${product.id}">Add to cart</button>
            <button class="saved-list-remove" type="button" data-saved-remove="${product.id}">Remove</button>
          </div>
        </article>
      `).join("")
      : `<p class="saved-list-empty">Tap the heart on an item to save it here.</p>`;
  }

  modal.hidden = false;
  document.querySelector("#lists-close").focus();
}

function updateAccountView() {
  const signedIn = Boolean(currentProfile);
  document.querySelector("#account-auth").hidden = signedIn;
  document.querySelector("#account-profile").hidden = !signedIn;
  document.querySelector("#account-label").textContent = signedIn
    ? currentProfile.name.split(/\s+/)[0]
    : "Account";

  if (signedIn) {
    document.querySelector("#profile-name").textContent = `Hello, ${currentProfile.name}`;
    document.querySelector("#profile-contact").textContent = currentProfile.contact;
    document.querySelector("#profile-wishlist").textContent = wishlistIds.size;
    document.querySelector("#profile-orders").textContent = orderHistory.length;
  }
}

function setAuthMode(mode) {
  const registering = mode === "register";
  const nameField = document.querySelector("#auth-name-field");
  const confirmField = document.querySelector("#auth-confirm-field");
  const nameInput = document.querySelector('[name="name"]');
  const passwordInput = document.querySelector('[name="password"]');
  const confirmInput = document.querySelector('[name="confirmPassword"]');

  nameField.hidden = !registering;
  confirmField.hidden = !registering;
  nameInput.required = registering;
  confirmInput.required = registering;
  passwordInput.autocomplete = registering ? "new-password" : "current-password";
  document.querySelector("#auth-submit").textContent = registering ? "Create account" : "Sign in";
  document.querySelector("#login-tab").classList.toggle("active", !registering);
  document.querySelector("#register-tab").classList.toggle("active", registering);
  document.querySelector("#login-tab").setAttribute("aria-selected", String(!registering));
  document.querySelector("#register-tab").setAttribute("aria-selected", String(registering));
  document.querySelector("#auth-error").hidden = true;
}

function openAccount() {
  updateAccountView();
  const modal = document.querySelector("#account-modal");
  modal.hidden = false;
  if (currentProfile) document.querySelector("#account-close").focus();
  else document.querySelector('[name="contact"]').focus();
}

function renderCategories() {
  categoryList.innerHTML = categories.map((category) => `
    <button
      class="category-button${category === activeCategory ? " active" : ""}"
      type="button"
      aria-pressed="${category === activeCategory}"
      data-category="${category}"
    >${category}</button>
  `).join("");

  const rail = document.querySelector("#category-rail");
  const railCategories = [
    ["Everything", "All"],
    ["Mugs", "Mugs"],
    ["Shirts", "Fashion"],
    ["Pants", "Pants"],
    ["Jewelry", "Jewellery"],
    ["Paintings", "Art"],
    ["Home", "Home"],
    ["Accessories", "Accessories"],
  ];
  rail.innerHTML = railCategories.map(([category, label]) => `
    <button type="button" data-category="${category}" class="${category === activeCategory ? "active" : ""}">
      <span>${category === "Jewelry" ? "◆" : category === "Paintings" ? "▧" : category === "Mugs" ? "☕" : "◈"}</span>
      ${label}
    </button>
  `).join("");
}

function renderProducts() {
  let filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "Everything" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.description} ${product.category} ${product.tag || ""}`
      .toLowerCase()
      .includes(searchTerm);
    return matchesCategory && matchesSearch;
  });
  if (searchTerm || sortMode === "name") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortMode === "price-low") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortMode === "price-high") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  }

  productCount.textContent = `${filteredProducts.length} ${filteredProducts.length === 1 ? "product" : "products"}`;
  if (filteredProducts.length === 0) {
    productGrid.innerHTML = `<p class="no-results">No products match your search. Try another term or category.</p>`;
    document.querySelector("#load-more-button").hidden = true;
    return;
  }

  const visibleProducts = filteredProducts.slice(0, visibleProductCount);
  productGrid.innerHTML = visibleProducts.map((product, index) => {
    const rating = (4.1 + ((product.name.length + index) % 8) * 0.1).toFixed(1);
    const reviews = 125 + ((product.name.length * 47 + index * 83) % 3900);
    const originalPrice = Math.round(product.price * 1.28);
    const discount = Math.round((1 - product.price / originalPrice) * 100);
    return `
    <article class="product-card" data-product-card="${product.id}" tabindex="0" aria-label="View details for ${product.name}">
      <div class="product-art" style="background:${product.background}">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        <img class="product-photo" src="${product.image}" alt="${product.imageAlt}" loading="lazy" />
        <span class="product-image-fallback" style="background:${product.color}" aria-hidden="true" hidden>${product.emoji}</span>
        <button class="wishlist-button${wishlistIds.has(product.id) ? " active" : ""}" type="button" data-wishlist="${product.id}" aria-label="${wishlistIds.has(product.id) ? "Remove" : "Add"} ${product.name} ${wishlistIds.has(product.id) ? "from" : "to"} wishlist" aria-pressed="${wishlistIds.has(product.id)}">${wishlistIds.has(product.id) ? "♥" : "♡"}</button>
      </div>
      <div class="product-info">
        <div><h3>${product.name}</h3><p>${product.description}</p></div>
      </div>
      <div class="product-rating"><span>${rating} ★</span><small>${reviews.toLocaleString("en-IN")} reviews</small></div>
      <div class="product-price-row">
        <span class="product-price">${formatPrice(product.price * 83)}</span>
        <del>${formatPrice(originalPrice * 83)}</del>
        <strong>${discount}% off</strong>
      </div>
      <button class="add-button" type="button" data-add="${product.id}" aria-label="Add ${product.name} to your bag">
        <span class="add-label">Add to cart</span><span class="add-icon" aria-hidden="true">+</span>
      </button>
    </article>
  `}).join("");

  const loadMoreButton = document.querySelector("#load-more-button");
  const remainingCount = filteredProducts.length - visibleProducts.length;
  loadMoreButton.hidden = remainingCount <= 0;
  loadMoreButton.innerHTML = `Load ${Math.min(9, remainingCount)} more <span aria-hidden="true">↓</span>`;
}

function getCartCount() {
  return [...cart.values()].reduce((total, quantity) => total + quantity, 0);
}

function getCartTotal() {
  const usdTotal = [...cart.entries()].reduce((total, [id, quantity]) => {
    return total + productsById.get(id).price * quantity;
  }, 0);
  return usdTotal * 83;
}

function renderCart() {
  const entries = [...cart.entries()];
  const count = getCartCount();
  const total = getCartTotal();
  document.querySelector("#header-count").textContent = count;
  document.querySelector("#cart-title-count").textContent = `(${count})`;
  document.querySelector("#cart-total").textContent = formatPrice(total);
  cartEmpty.hidden = entries.length > 0;
  cartFooter.hidden = entries.length === 0;

  cartItems.innerHTML = entries.map(([id, quantity]) => {
    const product = productsById.get(id);
    return `
      <article class="cart-item">
        <div class="cart-item-art" aria-hidden="true">
          <img class="cart-item-photo" src="${product.image}" alt="" loading="lazy" />
          <span class="cart-item-fallback" hidden>${product.emoji}</span>
        </div>
        <div class="cart-item-copy">
          <h3>${product.name}</h3>
          <p>${formatPrice(product.price * 83)} each</p>
          <div class="quantity-control" aria-label="Quantity for ${product.name}">
            <button type="button" data-quantity="-1" data-id="${id}" aria-label="Decrease ${product.name} quantity">−</button>
            <span>${quantity}</span>
            <button type="button" data-quantity="1" data-id="${id}" aria-label="Increase ${product.name} quantity">+</button>
            <button class="remove-item" type="button" data-remove="${id}" aria-label="Remove ${product.name}">Remove</button>
          </div>
        </div>
        <span class="cart-item-price">${formatPrice(product.price * quantity * 83)}</span>
      </article>
    `;
  }).join("");

  const freeShippingMinimum = 75 * 83;
  const remaining = Math.max(0, freeShippingMinimum - total);
  const progress = Math.min(100, (total / freeShippingMinimum) * 100);
  document.querySelector("#shipping-note").innerHTML = total >= freeShippingMinimum
    ? `You’ve unlocked free shipping!<span class="shipping-track"><span style="width:100%"></span></span>`
    : `${formatPrice(remaining)} away from free shipping<span class="shipping-track"><span style="width:${progress}%"></span></span>`;
}

function renderCheckout() {
  const entries = [...cart.entries()];
  const total = getCartTotal();
  const shipping = total >= 75 * 83 ? 0 : 8.95 * 83;
  const tax = total * 0.0825;
  const estimatedTotal = total + shipping + tax;
  document.querySelector("#checkout-items").innerHTML = entries.map(([id, quantity]) => {
    const product = productsById.get(id);
    return `<div class="checkout-line-item"><span>${product.name} <small>× ${quantity}</small></span><span>${formatPrice(product.price * quantity * 83)}</span></div>`;
  }).join("");
  document.querySelector("#checkout-subtotal").textContent = formatPrice(total);
  document.querySelector("#checkout-shipping").textContent = shipping === 0 ? "Free" : formatPrice(shipping);
  document.querySelector("#checkout-tax").textContent = formatPrice(tax);
  document.querySelector("#checkout-total").textContent = formatPrice(estimatedTotal);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("visible"), 2200);
}

function getSuggestedProducts() {
  return products.filter((product) => {
    return `${product.name} ${product.description} ${product.category} ${product.tag || ""}`
      .toLowerCase()
      .includes(searchTerm);
  }).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 5);
}

function renderSearchSuggestions() {
  const suggestions = document.querySelector("#search-suggestions");
  const searchInput = document.querySelector("#product-search");

  if (!searchTerm) {
    suggestions.hidden = true;
    searchInput.setAttribute("aria-expanded", "false");
    return;
  }

  if (suggestions.hidden === false) {
    suggestions.dataset.selected = "-1";
  }

  const matchingProducts = getSuggestedProducts();
  if (matchingProducts.length === 0) {
    suggestions.innerHTML = `<p class="suggestion-empty">No matching products</p>`;
  } else {
    suggestions.innerHTML = matchingProducts.map((product) => `
      <button class="search-suggestion" type="button" role="option" data-suggestion="${product.id}">
        <span class="suggestion-art">
          <img class="suggestion-photo" src="${product.image}" alt="" />
          <span class="suggestion-fallback" style="background:${product.color}" hidden>${product.emoji}</span>
        </span>
        <span class="suggestion-copy">
          <span class="suggestion-name">${product.name}</span>
          <span class="suggestion-category">${product.category}</span>
        </span>
        <span class="suggestion-price">${formatPrice(product.price * 83)}</span>
      </button>
    `).join("");
  }

  suggestions.hidden = false;
  searchInput.setAttribute("aria-expanded", "true");
}

function selectSuggestion(productId) {
  const product = productsById.get(productId);
  if (!product) return;
  closeProductDetails();
  const searchInput = document.querySelector("#product-search");
  searchInput.value = product.name;
  searchTerm = product.name.toLowerCase();
  activeCategory = "Everything";
  visibleProductCount = 9;
  renderCategories();
  renderProducts();
  renderSearchSuggestions();
  document.querySelector("#search-suggestions").hidden = true;
  searchInput.setAttribute("aria-expanded", "false");
  document.querySelector("#shop").scrollIntoView({ behavior: "smooth", block: "start" });
}

function openProductDetails(productId) {
  const product = productsById.get(productId);
  if (!product) return;

  const detailPage = document.querySelector("#product-detail-page");
  const loading = document.querySelector("#detail-loading");
  const content = document.querySelector("#detail-content");
  document.querySelector("#shop").hidden = true;
  detailPage.hidden = false;
  loading.hidden = false;
  content.hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
  window.clearTimeout(productDetailTimeout);
  productDetailTimeout = window.setTimeout(() => {
    const rating = (4.1 + (product.name.length % 8) * 0.1).toFixed(1);
    document.querySelector("#detail-category").textContent = product.category;
    document.querySelector("#detail-name").textContent = product.name;
    document.querySelector("#detail-rating").textContent = `${rating} ★ · Customer rating`;
    document.querySelector("#detail-price").textContent = formatPrice(product.price * 83);
    document.querySelector("#detail-description").textContent = product.description;
    document.querySelector("#detail-tag").textContent = product.tag || "MIGHTOFF everyday edit";
    document.querySelector("#detail-full-description").textContent =
      `${product.name} is part of our ${product.category.toLowerCase()} collection. ${product.description}. Selected for everyday use and easy to pair with your routine.`;
    document.querySelector("#detail-category-value").textContent = product.category;
    document.querySelector("#detail-product-code").textContent = product.id.toUpperCase();
    const image = document.querySelector("#detail-image");
    const fallback = document.querySelector("#detail-image-fallback");
    image.hidden = false;
    fallback.hidden = true;
    image.src = product.image;
    image.alt = product.imageAlt;
    fallback.textContent = product.emoji;
    document.querySelector("#detail-add-button").dataset.detailAdd = product.id;
    const wishlistButton = document.querySelector("#detail-wishlist-button");
    wishlistButton.dataset.detailWishlist = product.id;
    wishlistButton.textContent = wishlistIds.has(product.id) ? "♥ Saved to wishlist" : "♡ Save to wishlist";
    loading.hidden = true;
    content.hidden = false;
  }, 450);
}

function closeProductDetails() {
  window.clearTimeout(productDetailTimeout);
  document.querySelector("#product-detail-page").hidden = true;
  document.querySelector("#shop").hidden = false;
}

function openCheckout() {
  if (cart.size === 0) return;
  renderCheckout();
  lastFocusedElement = document.activeElement;
  checkoutModal.hidden = false;
  document.querySelector("#modal-close").focus();
  document.body.style.overflow = "hidden";
}

function closeCheckout() {
  checkoutModal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
}

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  closeProductDetails();
  searchTerm = "";
  document.querySelector("#product-search").value = "";
  visibleProductCount = 9;
  renderCategories();
  renderProducts();
});

document.querySelector("#category-rail").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  closeProductDetails();
  searchTerm = "";
  document.querySelector("#product-search").value = "";
  visibleProductCount = 9;
  renderCategories();
  renderProducts();
  document.querySelector("#shop").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#sort-products").addEventListener("change", (event) => {
  sortMode = event.target.value;
  renderProducts();
});

productGrid.addEventListener("click", (event) => {
  const wishlistButton = event.target.closest("[data-wishlist]");
  if (wishlistButton) {
    const id = wishlistButton.dataset.wishlist;
    if (wishlistIds.has(id)) wishlistIds.delete(id);
    else wishlistIds.add(id);
    saveWishlist();
    if (currentProfile) updateAccountView();
    renderProducts();
    showToast(wishlistIds.has(id) ? "Saved to your wishlist" : "Removed from your wishlist");
    return;
  }
  const button = event.target.closest("[data-add]");
  if (button) {
    const product = productsById.get(button.dataset.add);
    cart.set(product.id, (cart.get(product.id) || 0) + 1);
    saveCart();
    renderCart();
    showToast(`${product.name} added to your bag`);
    return;
  }
  const productCard = event.target.closest("[data-product-card]");
  if (productCard) openProductDetails(productCard.dataset.productCard);
});

productGrid.addEventListener("keydown", (event) => {
  const productCard = event.target.closest("[data-product-card]");
  if (productCard && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openProductDetails(productCard.dataset.productCard);
  }
});

document.querySelector("#detail-back-button").addEventListener("click", closeProductDetails);
document.querySelector("#detail-image").addEventListener("error", (event) => {
  event.target.hidden = true;
  document.querySelector("#detail-image-fallback").hidden = false;
});
document.querySelector("#detail-add-button").addEventListener("click", (event) => {
  const product = productsById.get(event.currentTarget.dataset.detailAdd);
  if (!product) return;
  cart.set(product.id, (cart.get(product.id) || 0) + 1);
  saveCart();
  renderCart();
  showToast(`${product.name} added to your cart`);
});
document.querySelector("#detail-wishlist-button").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const id = button.dataset.detailWishlist;
  if (!productsById.has(id)) return;
  if (wishlistIds.has(id)) wishlistIds.delete(id);
  else wishlistIds.add(id);
  saveWishlist();
  if (currentProfile) updateAccountView();
  button.textContent = wishlistIds.has(id) ? "♥ Saved to wishlist" : "♡ Save to wishlist";
  renderProducts();
});

productGrid.addEventListener("error", (event) => {
  if (!event.target.matches(".product-photo")) return;
  event.target.hidden = true;
  event.target.nextElementSibling.hidden = false;
}, true);

cartItems.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    cart.delete(removeButton.dataset.remove);
    saveCart();
    renderCart();
    return;
  }

  const quantityButton = event.target.closest("[data-quantity]");
  if (!quantityButton) return;
  const id = quantityButton.dataset.id;
  const quantity = (cart.get(id) || 0) + Number(quantityButton.dataset.quantity);
  if (quantity <= 0) cart.delete(id);
  else cart.set(id, quantity);
  saveCart();
  renderCart();
});

cartItems.addEventListener("error", (event) => {
  if (!event.target.matches(".cart-item-photo")) return;
  event.target.hidden = true;
  event.target.nextElementSibling.hidden = false;
}, true);

document.querySelector("#product-search").addEventListener("input", (event) => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderSearchSuggestions();
  if (!searchTerm) {
    activeCategory = "Everything";
    visibleProductCount = 9;
    renderCategories();
    renderProducts();
  }
});

document.querySelector("#product-search").addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  closeProductDetails();
  const submittedText = event.target.value.trim();
  searchTerm = submittedText.toLowerCase();
  activeCategory = "Everything";
  visibleProductCount = 9;
  renderCategories();
  document.querySelector("#search-suggestions").hidden = true;
  document.querySelector("#product-search").setAttribute("aria-expanded", "false");

  const catalogResults = document.querySelector("#catalog-results");
  const loading = document.querySelector("#search-loading");
  catalogResults.setAttribute("aria-busy", "true");
  loading.hidden = false;
  window.clearTimeout(searchLoadingTimeout);
  searchLoadingTimeout = window.setTimeout(() => {
    renderProducts();
    document.querySelector("#collection-title").textContent = searchTerm ? `Results for "${submittedText}"` : "Recommended for you";
    document.querySelector("#result-eyebrow").textContent = searchTerm ? "Search results" : "Top deals";
    loading.hidden = true;
    catalogResults.setAttribute("aria-busy", "false");
    document.querySelector("#shop").scrollIntoView({ behavior: "smooth", block: "start" });
  }, 550);
});

document.querySelector("#load-more-button").addEventListener("click", () => {
  visibleProductCount += 9;
  renderProducts();
});

document.querySelector("#search-suggestions").addEventListener("click", (event) => {
  const button = event.target.closest("[data-suggestion]");
  if (!button) return;
  selectSuggestion(button.dataset.suggestion);
});

document.querySelector("#search-suggestions").addEventListener("error", (event) => {
  if (!event.target.matches(".suggestion-photo")) return;
  event.target.hidden = true;
  event.target.nextElementSibling.hidden = false;
}, true);

document.querySelector("#product-search").addEventListener("focus", renderSearchSuggestions);
document.querySelector("#product-search").addEventListener("blur", () => {
  window.setTimeout(() => {
    document.querySelector("#search-suggestions").hidden = true;
    document.querySelector("#product-search").setAttribute("aria-expanded", "false");
  }, 150);
});

document.querySelector("#checkout-button").addEventListener("click", openCheckout);
document.querySelector("#modal-close").addEventListener("click", closeCheckout);
document.querySelector("#account-link").addEventListener("click", openAccount);
document.querySelector("#account-close").addEventListener("click", () => {
  document.querySelector("#account-modal").hidden = true;
});
document.querySelector("#account-modal").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.hidden = true;
});
document.querySelector("#login-tab").addEventListener("click", () => setAuthMode("login"));
document.querySelector("#register-tab").addEventListener("click", () => setAuthMode("register"));
document.querySelector("#account-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const contact = String(formData.get("contact") || "").trim();
  const password = String(formData.get("password") || "");
  const confirmPassword = String(formData.get("confirmPassword") || "");
  const registering = !document.querySelector("#auth-confirm-field").hidden;
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const mobileDigits = contact.replace(/\D/g, "");
  const mobileIsValid = /^[+\d().\-\s]+$/.test(contact) && mobileDigits.length >= 7 && mobileDigits.length <= 15;
  const error = document.querySelector("#auth-error");

  if (!contact || (!emailIsValid && !mobileIsValid)) {
    error.textContent = "Enter a valid email address or mobile number.";
  } else if (password.length < 8) {
    error.textContent = "Use a password with at least 8 characters.";
  } else if (registering && !name) {
    error.textContent = "Enter your full name to create an account.";
  } else if (registering && password !== confirmPassword) {
    error.textContent = "The passwords do not match.";
  } else if (!registering && (!savedAccountProfile || normalizeContact(savedAccountProfile.contact) !== normalizeContact(contact))) {
    error.textContent = "No demo account was found for this email or mobile on this browser. Create an account first.";
  } else {
    if (registering) {
      savedAccountProfile = { name, contact };
      localStorage.setItem("mightoff-account-profile", JSON.stringify(savedAccountProfile));
    }
    currentProfile = savedAccountProfile;
    localStorage.setItem("mightoff-session", "active");
    updateAccountView();
    showToast(registering ? "Demo account created" : "Signed in to your demo account");
    form.reset();
    setAuthMode("login");
    return;
  }

  error.hidden = false;
});
document.querySelector("#signout-button").addEventListener("click", () => {
  localStorage.removeItem("mightoff-session");
  currentProfile = null;
  updateAccountView();
  showToast("You have signed out");
});
document.querySelector("#wishlist-link").addEventListener("click", () => showSavedList("wishlist"));
document.querySelector("#orders-link").addEventListener("click", () => showSavedList("orders"));
document.querySelector("#lists-close").addEventListener("click", () => {
  document.querySelector("#lists-modal").hidden = true;
});
document.querySelector("#lists-modal").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.hidden = true;
});
document.querySelector("#saved-list").addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-saved-remove]");
  if (removeButton) {
    wishlistIds.delete(removeButton.dataset.savedRemove);
    saveWishlist();
    showSavedList("wishlist");
    renderProducts();
    return;
  }
  const button = event.target.closest("[data-saved-add]");
  if (!button) return;
  const product = productsById.get(button.dataset.savedAdd);
  if (!product) return;
  cart.set(product.id, (cart.get(product.id) || 0) + 1);
  saveCart();
  renderCart();
  showToast(`${product.name} added to your cart`);
});
document.querySelector("#checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const subtotal = getCartTotal();
  const shipping = subtotal >= 75 * 83 ? 0 : 8.95 * 83;
  const tax = subtotal * 0.0825;
  orderHistory.push({
    id: String(Date.now()).slice(-8),
    date: new Date().toISOString(),
    items: [...cart.entries()].map(([id, quantity]) => ({ name: productsById.get(id).name, quantity })),
    total: subtotal + shipping + tax,
  });
  localStorage.setItem("mightoff-orders", JSON.stringify(orderHistory));
  if (currentProfile) updateAccountView();
  cart.clear();
  saveCart();
  renderCart();
  closeCheckout();
  showToast("Demo order placed successfully");
});
checkoutModal.addEventListener("click", (event) => {
  if (event.target === checkoutModal) closeCheckout();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !checkoutModal.hidden) closeCheckout();
  if (event.key === "Escape" && !document.querySelector("#lists-modal").hidden) {
    document.querySelector("#lists-modal").hidden = true;
  }
  if (event.key === "Escape" && !document.querySelector("#account-modal").hidden) {
    document.querySelector("#account-modal").hidden = true;
  }
  if (event.key === "/" && checkoutModal.hidden && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    document.querySelector("#product-search").focus();
  }
});

renderCategories();
renderProducts();
renderCart();
document.querySelector("#wishlist-count").textContent = wishlistIds.size;
setAuthMode("login");
updateAccountView();