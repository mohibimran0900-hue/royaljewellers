
/* ==========================================
   ROYAL JEWELLERS — SCRIPT.JS
   Black & Gold Luxury Jewellery Store
   ========================================== */

"use strict";

/* 1. PRODUCTS */

const products = [
  {
    id: 1,
    name: "Royal Diamond Ring",
    category: "ring",
    price: 125000,
    tag: "BESTSELLER",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",
    description: "A statement-inspired ring for unforgettable celebrations."
  },
  {
    id: 2,
    name: "Golden Heart Locket",
    category: "locket",
    price: 85000,
    tag: "POPULAR",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85",
    description: "A delicate pendant-inspired design with a timeless finish."
  },
  {
    id: 3,
    name: "Royal Diamond Necklace",
    category: "necklace",
    price: 250000,
    tag: "EXCLUSIVE",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85",
    description: "A statement necklace inspired by classic royal elegance."
  },
  {
    id: 4,
    name: "Golden Classic Ring",
    category: "ring",
    price: 95000,
    tag: "NEW ARRIVAL",
    rating: "★★★★☆",
    image: "https://images.unsplash.com/photo-1599459183200-59c7687a0275?auto=format&fit=crop&w=900&q=85",
    description: "A refined ring design for a polished everyday look."
  },
  {
    id: 5,
    name: "Royal Pendant Locket",
    category: "locket",
    price: 65000,
    tag: "ELEGANT",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85",
    description: "A graceful pendant to celebrate personal memories."
  },
  {
    id: 6,
    name: "Golden Luxe Necklace",
    category: "necklace",
    price: 185000,
    tag: "LUXURY",
    rating: "★★★★☆",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85",
    description: "An elegant necklace for special occasions and gifting."
  },
  {
    id: 7,
    name: "Classic Solitaire Ring",
    category: "ring",
    price: 110000,
    tag: "TIMELESS",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1603561596112-0a132b757442?auto=format&fit=crop&w=900&q=85",
    description: "Minimal elegance with a timeless solitaire-inspired look."
  },
  {
    id: 8,
    name: "Golden Memory Locket",
    category: "locket",
    price: 72000,
    tag: "GIFT PICK",
    rating: "★★★★☆",
    image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=85",
    description: "A thoughtful locket style for a meaningful gift."
  },
  {
    id: 9,
    name: "Evening Glow Necklace",
    category: "necklace",
    price: 210000,
    tag: "SIGNATURE",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=900&q=85",
    description: "A striking finishing touch for an evening look."
  }
];

/* 2. STORAGE AND VARIABLES */

const STORAGE_CART = "royalJewellersCartV2";
const STORAGE_WISH = "royalJewellersWishV2";

let cart = readStorage(STORAGE_CART, []);
let wishlist = readStorage(STORAGE_WISH, []);
let activeFilter = "all";
let toastTimeout;

/* 3. LOCAL STORAGE */

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveStorage() {
  try {
    localStorage.setItem(
      STORAGE_CART,
      JSON.stringify(cart)
    );

    localStorage.setItem(
      STORAGE_WISH,
      JSON.stringify(wishlist)
    );
  } catch (error) {
    // Website continues working during this session.
  }
}

/* 4. HELPER FUNCTIONS */

function formatPrice(value) {
  return "Rs. " + Number(value).toLocaleString("en-PK");
}

function safeText(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function notify(message) {
  const toast = document.getElementById("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

function findProduct(id) {
  return products.find(
    product => product.id === Number(id)
  );
}

function cartQuantity() {
  return cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
}

function cartSubtotal() {
  return cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
}

/* 5. DISPLAY PRODUCTS */

function renderProductCards(list) {
  const grid = document.getElementById("productGrid");

  if (!grid) return;

  if (!list.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <strong>No jewellery found</strong>
        Try another search or category.
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map(product => {
    const saved = wishlist.includes(product.id);

    return `
      <article class="product-card">

        <div class="product-image">

          <img
            src="${product.image}"
            alt="${safeText(product.name)}"
            loading="lazy"
          >

          <span class="product-tag">
            ${safeText(product.tag)}
          </span>

          <div class="product-tools">

            <button
              type="button"
              data-wish="${product.id}"
              class="${saved ? "is-saved" : ""}"
              aria-label="Add ${safeText(product.name)} to wishlist"
            >
              ${saved ? "♥" : "♡"}
            </button>

            <button
              type="button"
              data-quick="${product.id}"
              aria-label="Quick view ${safeText(product.name)}"
            >
              ⌕
            </button>

          </div>
        </div>

        <div class="product-info">

          <span class="product-category">
            ${safeText(product.category)}
          </span>

          <h3>${safeText(product.name)}</h3>

          <div class="product-rating">
            ${product.rating}
            <span class="muted">Customer favourite</span>
          </div>

          <p>${safeText(product.description)}</p>

          <strong class="product-price">
            ${formatPrice(product.price)}
          </strong>

          <div class="product-actions">

            <button
              type="button"
              class="btn outline-btn"
              data-add="${product.id}"
            >
              Add to Bag
            </button>

            <button
              type="button"
              class="btn gold-btn"
              data-buy="${product.id}"
            >
              Buy Now →
            </button>

          </div>
        </div>

      </article>
    `;
  }).join("");
}

/* 6. SEARCH, FILTER AND SORT */

function renderProducts() {
  const searchInput =
    document.getElementById("productSearch");

  const searchTerm = searchInput
    ? searchInput.value.trim().toLowerCase()
    : "";

  let visible = products.filter(product => {
    const matchesCategory =
      activeFilter === "all" ||
      product.category === activeFilter;

    const searchableText = (
      product.name + " " +
      product.category + " " +
      product.description
    ).toLowerCase();

    const matchesSearch =
      searchableText.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  const sort =
    document.getElementById("sortProducts")?.value ||
    "featured";

  if (sort === "price-low") {
    visible.sort((a, b) => a.price - b.price);
  }

  if (sort === "price-high") {
    visible.sort((a, b) => b.price - a.price);
  }

  if (sort === "name") {
    visible.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  renderProductCards(visible);

  const results = document.getElementById("resultsLine");

  if (results) {
    results.textContent =
      `${visible.length} piece${visible.length === 1 ? "" : "s"} to explore`;
  }
}

/* 7. ADD TO CART */

function addToCart(id, openDrawer = false) {
  const product = findProduct(id);

  if (!product) return;

  const existing = cart.find(
    item => item.id === product.id
  );

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  saveStorage();
  renderCart();

  notify(`${product.name} added to your bag.`);

  if (openDrawer) {
    openPanel("cartOverlay");
  }
}

/* 8. CHANGE PRODUCT QUANTITY */

function changeQuantity(id, delta) {
  const item = cart.find(
    product => product.id === Number(id)
  );

  if (!item) return;

  item.quantity += Number(delta);

  if (item.quantity < 1) {
    cart = cart.filter(
      product => product.id !== Number(id)
    );
  }

  saveStorage();
  renderCart();
}

/* 9. REMOVE CART ITEM */

function removeFromCart(id) {
  cart = cart.filter(
    item => item.id !== Number(id)
  );

  saveStorage();
  renderCart();

  notify("Item removed from your bag.");
}

/* 10. DISPLAY CART */

function renderCart() {
  const count = document.getElementById("cartCount");

  if (count) {
    count.textContent = cartQuantity();
  }

  const itemsContainer =
    document.getElementById("cartItems");

  if (itemsContainer) {
    if (!cart.length) {
      itemsContainer.innerHTML = `
        <div class="empty-state">
          <strong>Your bag is waiting.</strong>
          Add a piece you love to get started.
        </div>
      `;
    } else {
      itemsContainer.innerHTML = cart.map(item => `
        <div class="cart-line">

          <img
            src="${item.image}"
            alt="${safeText(item.name)}"
          >

          <div>
            <h3>${safeText(item.name)}</h3>

            <p>${formatPrice(item.price)}</p>

            <div class="quantity-controls">

              <button
                data-qty="${item.id}"
                data-delta="-1"
                aria-label="Decrease quantity"
              >
                −
              </button>

              <span>${item.quantity}</span>

              <button
                data-qty="${item.id}"
                data-delta="1"
                aria-label="Increase quantity"
              >
                +
              </button>

            </div>
          </div>

          <button
            class="remove-item"
            data-remove="${item.id}"
          >
            Remove
          </button>

        </div>
      `).join("");
    }
  }

  const total = document.getElementById("cartTotal");

  if (total) {
    total.textContent = formatPrice(cartSubtotal());
  }

  const checkoutTotal =
    document.getElementById("checkoutTotal");

  if (checkoutTotal) {
    checkoutTotal.textContent =
      formatPrice(cartSubtotal());
  }
}

/* 11. WISHLIST */

function toggleWishlist(id) {
  const product = findProduct(id);

  if (!product) return;

  if (wishlist.includes(product.id)) {
    wishlist = wishlist.filter(
      savedId => savedId !== product.id
    );

    notify("Removed from your wishlist.");
  } else {
    wishlist.push(product.id);

    notify("Saved to your wishlist.");
  }

  saveStorage();
  renderProducts();
  renderWishlist();
}

function renderWishlist() {
  const count =
    document.getElementById("wishlistCount");

  if (count) {
    count.textContent = wishlist.length;
  }

  const container =
    document.getElementById("wishlistItems");

  if (!container) return;

  const savedProducts = wishlist
    .map(findProduct)
    .filter(Boolean);

  if (!savedProducts.length) {
    container.innerHTML = `
      <div class="empty-state">
        <strong>No saved pieces yet.</strong>
        Tap the heart on a product to keep it here.
      </div>
    `;
    return;
  }

  container.innerHTML = savedProducts.map(product => `
    <div class="cart-line">

      <img
        src="${product.image}"
        alt="${safeText(product.name)}"
      >

      <div>
        <h3>${safeText(product.name)}</h3>
        <p>${formatPrice(product.price)}</p>

        <button
          class="remove-item"
          data-wish="${product.id}"
        >
          ♥ Remove
        </button>
      </div>

      <button
        class="remove-item"
        data-buy="${product.id}"
      >
        Buy
      </button>

    </div>
  `).join("");
}

/* 12. OPEN AND CLOSE PANELS */

function openPanel(id) {
  document.getElementById(id)?.classList.add("open");
}

function closePanel(id) {
  document.getElementById(id)?.classList.remove("open");
}

/* 13. QUICK VIEW */

function showQuickView(id) {
  const product = findProduct(id);

  const modal = document.getElementById("quickView");

  const content =
    document.getElementById("quickViewContent");

  if (!product || !modal || !content) {
    if (product) {
      addToCart(id, true);
    }
    return;
  }

  content.innerHTML = `
    <div class="quick-content">

      <img
        src="${product.image}"
        alt="${safeText(product.name)}"
      >

      <div>

        <span class="eyebrow">
          ${safeText(product.category)} / ROYAL EDIT
        </span>

        <h2>${safeText(product.name)}</h2>

        <div class="product-rating">
          ${product.rating}
        </div>

        <strong class="quick-price">
          ${formatPrice(product.price)}
        </strong>

        <p>${safeText(product.description)}</p>

        <p class="muted tiny">
          Verify the material, authenticity and final price
          with the seller before a real purchase.
        </p>

        <div class="quick-actions">

          <button
            class="btn gold-btn"
            data-add="${product.id}"
          >
            Add to Bag
          </button>

          <button
            class="btn outline-btn"
            data-buy="${product.id}"
          >
            Buy Now →
          </button>

        </div>

      </div>
    </div>
  `;

  modal.classList.add("open");
}

/* 14. CHECKOUT */

function beginCheckout() {
  if (!cart.length) {
    notify("Your shopping bag is empty.");
    return;
  }

  closePanel("cartOverlay");

  const total =
    document.getElementById("checkoutTotal");

  if (total) {
    total.textContent = formatPrice(cartSubtotal());
  }

  openPanel("checkoutModal");
}

/* 15. CATEGORY FILTER */

function setFilter(filter) {
  activeFilter = filter;

  document.querySelectorAll("[data-filter]")
    .forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.filter === filter
      );
    });

  renderProducts();
}

/* 16. NAVIGATION AND MODALS */

function initNavigation() {
  document.getElementById("menuToggle")
    ?.addEventListener("click", () => {
      document.getElementById("navMenu")
        ?.classList.toggle("show");
    });

  document.querySelectorAll("#navMenu a")
    .forEach(link => {
      link.addEventListener("click", () => {
        document.getElementById("navMenu")
          ?.classList.remove("show");
      });
    });

  document.getElementById("openCart")
    ?.addEventListener("click", () => {
      openPanel("cartOverlay");
    });

  document.getElementById("closeCart")
    ?.addEventListener("click", () => {
      closePanel("cartOverlay");
    });

  document.getElementById("openWishlist")
    ?.addEventListener("click", () => {
      openPanel("wishlistOverlay");
    });

  document.getElementById("closeWishlist")
    ?.addEventListener("click", () => {
      closePanel("wishlistOverlay");
    });

  document.getElementById("closeQuickView")
    ?.addEventListener("click", () => {
      closePanel("quickView");
    });

  document.getElementById("closeCheckout")
    ?.addEventListener("click", () => {
      closePanel("checkoutModal");
    });

  document.getElementById("checkoutBtn")
    ?.addEventListener("click", beginCheckout);

  [
    "cartOverlay",
    "wishlistOverlay",
    "quickView",
    "checkoutModal"
  ].forEach(id => {
    document.getElementById(id)
      ?.addEventListener("click", event => {
        if (event.target.id === id) {
          closePanel(id);
        }
      });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      [
        "cartOverlay",
        "wishlistOverlay",
        "quickView",
        "checkoutModal"
      ].forEach(closePanel);
    }
  });
}

/* 17. PRODUCT BUTTON EVENTS */

function initProductInteractions() {
  document.addEventListener("click", event => {
    const add = event.target.closest("[data-add]");
    const buy = event.target.closest("[data-buy]");
    const wish = event.target.closest("[data-wish]");
    const quick = event.target.closest("[data-quick]");
    const qty = event.target.closest("[data-qty]");
    const remove = event.target.closest("[data-remove]");

    if (add) {
      addToCart(add.dataset.add);
    }

    if (buy) {
      closePanel("quickView");
      addToCart(buy.dataset.buy, true);
    }

    if (wish) {
      toggleWishlist(wish.dataset.wish);
    }

    if (quick) {
      showQuickView(quick.dataset.quick);
    }

    if (qty) {
      changeQuantity(
        qty.dataset.qty,
        qty.dataset.delta
      );
    }

    if (remove) {
      removeFromCart(remove.dataset.remove);
    }
  });

  document.querySelectorAll(".filter-btn")
    .forEach(button => {
      button.addEventListener("click", () => {
        setFilter(button.dataset.filter);
      });
    });

  document.getElementById("productSearch")
    ?.addEventListener("input", renderProducts);

  document.getElementById("sortProducts")
    ?.addEventListener("change", renderProducts);
}

/* 18. FORMS AND NOTIFICATIONS */

function initForms() {
  document.getElementById("newsletterForm")
    ?.addEventListener("submit", event => {
      event.preventDefault();

      notify("Thanks for your interest in Royal Jewellers!");

      event.currentTarget.reset();
    });

  document.getElementById("contactForm")
    ?.addEventListener("submit", event => {
      event.preventDefault();

      const name =
        event.currentTarget.elements.name.value.trim();

      notify(
        `Thank you${name ? ", " + name : ""}. This demo message has not been sent.`
      );

      event.currentTarget.reset();
    });

  document.getElementById("checkoutForm")
    ?.addEventListener("submit", event => {
      event.preventDefault();

      if (!cart.length) {
        closePanel("checkoutModal");
        notify("Your bag is empty.");
        return;
      }

      const form = event.currentTarget;
      const name = form.elements.name.value.trim();

      if (!name) return;

      const orderId =
        "RJ-" + Date.now().toString().slice(-7);

      const total = formatPrice(cartSubtotal());

      /*
        DEMO CHECKOUT ONLY:
        Customer details are not transmitted.
        No real order or payment is processed.
      */

      cart = [];

      saveStorage();
      renderCart();

      form.reset();

      closePanel("checkoutModal");

      notify(
        `Demo order ${orderId} created for ${total}. No real order was sent.`
      );
    });
}

/* 19. BACK TO TOP AND ANIMATIONS */

function initPageHelpers() {
  const backTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    backTop?.classList.toggle(
      "visible",
      window.scrollY > 500
    );
  }, { passive: true });

  backTop?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  const revealElements =
    document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("revealed");
    });
  }

  /* Category shortcut links */

  const requestedCategory =
    new URLSearchParams(window.location.search)
      .get("category");

  if (
    ["ring", "locket", "necklace"].includes(requestedCategory)
  ) {
    setFilter(requestedCategory);
  }
}

/* 20. START WEBSITE */

function init() {
  initNavigation();
  initProductInteractions();
  initForms();

  renderProducts();
  renderCart();
  renderWishlist();

  initPageHelpers();
}

document.addEventListener("DOMContentLoaded", init);
