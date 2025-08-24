// Mobile menu toggle
document.querySelector(".menu-toggle").addEventListener("click", () => {
  document.querySelector(".menu").classList.toggle("show");
});


// Tiny JS connectivity test + year
document.addEventListener('DOMContentLoaded', () => {
  const badge = document.getElementById('js-ok');
  if (badge) badge.textContent = 'JS connected ✅';
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
  console.log('JS is connected and running.');
});


  // Sample product data grouped by category
  const products = {
    Cleansers: [
      { name: "Gentle Foam Cleanser", price: "₦5,500", rating: "4.6★" },
      { name: "Hydrating Face Wash", price: "₦6,200", rating: "4.9★" },
      { name: "Deep Pore Cleanser", price: "₦7,000", rating: "4.7★" },
      { name: "Brightening Cleanser", price: "₦6,800", rating: "4.8★" },
      { name: "Micellar Water", price: "₦4,200", rating: "4.5★" },
    ],
    Moisturizers: [
      { name: "Lightweight Gel Cream", price: "₦8,000", rating: "4.9★" },
      { name: "Rich Hydrating Cream", price: "₦9,500", rating: "4.7★" },
      { name: "Oil-Free Moisturizer", price: "₦7,800", rating: "4.8★" },
      { name: "Barrier Repair Cream", price: "₦10,000", rating: "4.9★" },
      { name: "Daily Glow Lotion", price: "₦6,500", rating: "4.6★" },
    ],
    Serums: [
      { name: "Vitamin C Serum", price: "₦12,000", rating: "4.8★" },
      { name: "Niacinamide Serum", price: "₦9,800", rating: "4.9★" },
      { name: "Hyaluronic Acid Serum", price: "₦11,000", rating: "4.7★" },
      { name: "Retinol Serum", price: "₦13,500", rating: "4.8★" },
      { name: "Brightening Serum", price: "₦10,200", rating: "4.6★" },
    ],
    Sunscreens: [
      { name: "SPF 30 Lotion", price: "₦7,200", rating: "4.8★" },
      { name: "SPF 50 Gel", price: "₦8,500", rating: "4.9★" },
      { name: "Mineral Sunscreen", price: "₦9,000", rating: "4.7★" },
      { name: "Tinted Sunscreen", price: "₦8,800", rating: "4.6★" },
      { name: "Lightweight Sunscreen", price: "₦7,900", rating: "4.8★" },
    ],
    Treatments: [
      { name: "Acne Spot Treatment", price: "₦6,200", rating: "4.7★" },
      { name: "Exfoliating Mask", price: "₦7,500", rating: "4.8★" },
      { name: "Brightening Peel", price: "₦9,200", rating: "4.9★" },
      { name: "Soothing Overnight Mask", price: "₦8,600", rating: "4.6★" },
      { name: "Scar Treatment Gel", price: "₦10,000", rating: "4.8★" },
    ],
  };

  const pills = document.querySelectorAll(".pill");
  const grid = document.querySelector(".grid");

  // Render products for selected category
  function renderProducts(category) {
    grid.innerHTML = "";
    products[category].forEach(prod => {
      const card = document.createElement("article");
      card.className = "card product";
      card.innerHTML = `
        <div class="thumb"></div>
        <div class="prod-body">
          <h3>${prod.name}</h3>
          <div class="muted">Rating ${prod.rating}</div>
          <div class="prod-foot">
            <span class="price">${prod.price}</span>
            <button class="btn btn-primary">Add</button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  // Handle category pill clicks
  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      // remove active from all
      pills.forEach(p => p.classList.remove("active"));
      // add active to clicked
      pill.classList.add("active");
      // render that category
      renderProducts(pill.textContent);
    });
  });

  // Show first category by default
  renderProducts("Cleansers");


//Cart
document.addEventListener("DOMContentLoaded", () => {
  const products = {
    Cleansers: [
      { name: "Gentle Foam Cleanser", price: "₦5,500", rating: "4.6★" },
      { name: "Hydrating Face Wash", price: "₦6,200", rating: "4.9★" },
      { name: "Deep Pore Cleanser", price: "₦7,000", rating: "4.7★" },
      { name: "Brightening Cleanser", price: "₦6,800", rating: "4.8★" },
      { name: "Micellar Water", price: "₦4,200", rating: "4.5★" },
    ],
    Moisturizers: [
      { name: "Lightweight Gel Cream", price: "₦8,000", rating: "4.9★" },
      { name: "Rich Hydrating Cream", price: "₦9,500", rating: "4.7★" },
      { name: "Oil-Free Moisturizer", price: "₦7,800", rating: "4.8★" },
      { name: "Barrier Repair Cream", price: "₦10,000", rating: "4.9★" },
      { name: "Daily Glow Lotion", price: "₦6,500", rating: "4.6★" },
    ],
    Serums: [
      { name: "Vitamin C Serum", price: "₦12,000", rating: "4.8★" },
      { name: "Niacinamide Serum", price: "₦9,800", rating: "4.9★" },
      { name: "Hyaluronic Acid Serum", price: "₦11,000", rating: "4.7★" },
      { name: "Retinol Serum", price: "₦13,500", rating: "4.8★" },
      { name: "Brightening Serum", price: "₦10,200", rating: "4.6★" },
    ],
    Sunscreens: [
      { name: "SPF 30 Lotion", price: "₦7,200", rating: "4.8★" },
      { name: "SPF 50 Gel", price: "₦8,500", rating: "4.9★" },
      { name: "Mineral Sunscreen", price: "₦9,000", rating: "4.7★" },
      { name: "Tinted Sunscreen", price: "₦8,800", rating: "4.6★" },
      { name: "Lightweight Sunscreen", price: "₦7,900", rating: "4.8★" },
    ],
    Treatments: [
      { name: "Acne Spot Treatment", price: "₦6,200", rating: "4.7★" },
      { name: "Exfoliating Mask", price: "₦7,500", rating: "4.8★" },
      { name: "Brightening Peel", price: "₦9,200", rating: "4.9★" },
      { name: "Soothing Overnight Mask", price: "₦8,600", rating: "4.6★" },
      { name: "Scar Treatment Gel", price: "₦10,000", rating: "4.8★" },
    ],
  };

  const shopGrid = document.querySelector(".grid");
  const pills = document.querySelectorAll(".pill");
  const cartContainer = document.querySelector("#cart-items");
  const cartTotal = document.querySelector("#cart-total");

  let currentCategory = "Cleansers";
  let cart = [];

  // ---- CART STORAGE HELPERS ----
  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  function loadCart() {
    const stored = localStorage.getItem("cart");
    if (stored) {
      cart = JSON.parse(stored);
      renderCart();
    }
  }

  // Render products
  function renderProducts(category) {
    shopGrid.innerHTML = "";
    products[category].forEach((prod, index) => {
      const card = document.createElement("article");
      card.className = "card product";
      card.innerHTML = `
        <div class="thumb"></div>
        <div class="prod-body">
          <h3>${prod.name}</h3>
          <div class="muted">Rating ${prod.rating}</div>
          <div class="prod-foot">
            <span class="price">${prod.price}</span>
            <button class="btn btn-primary" data-index="${index}">Add</button>
          </div>
        </div>
      `;
      shopGrid.appendChild(card);
    });

    attachAddToCart(category);
  }

  // Add to cart logic
  function attachAddToCart(category) {
    shopGrid.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => {
        const index = btn.dataset.index;
        const product = products[category][index];
        const price = parseInt(product.price.replace(/[₦,]/g, ""));

        // Animate button
        btn.innerText = "Added to cart";
        btn.disabled = true;
        setTimeout(() => {
          btn.innerText = "Add";
          btn.disabled = false;
        }, 1000);

        // Add item
        cart.push({ title: product.name, price });
        saveCart();   // <<--- save to localStorage
        renderCart();
      });
    });
  }

  // Render cart
  function renderCart() {
    cartContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
      total += item.price;
      const li = document.createElement("li");
      li.innerHTML = `
        ${item.title} - ₦${item.price.toLocaleString()}
        <button class="remove" data-index="${index}">×</button>
      `;
      cartContainer.appendChild(li);
    });

    cartTotal.innerText = "₦" + total.toLocaleString();

    // Remove items
    cartContainer.querySelectorAll(".remove").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const index = e.target.dataset.index;
        cart.splice(index, 1);
        saveCart();   // <<--- update storage
        renderCart();
      });
    });
  }

  // Handle category switching
  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      pills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      currentCategory = pill.innerText;
      renderProducts(currentCategory);
    });
  });

  // Initial load
  renderProducts(currentCategory);
  loadCart();   // <<--- restore cart on page load
});

// Checkout button toggle
document.getElementById("checkout-btn").addEventListener("click", () => {
  document.getElementById("checkout-section").classList.toggle("hidden");
});

// Copy account number
document.getElementById("copy-account").addEventListener("click", () => {
  const accountNumber = document.getElementById("account-number").textContent;
  navigator.clipboard.writeText(accountNumber).then(() => {
    alert("Account number copied!");
  });
});

// Send order via WhatsApp
document.getElementById("whatsapp-btn").addEventListener("click", () => {
  const receipt = document.getElementById("receipt-upload").files[0];
  if (!receipt) {
    alert("Please upload your receipt before sending.");
    return;
  }

  // Collect cart items
  let items = [];
  document.querySelectorAll("#cart-items li").forEach(li => {
    items.push(li.textContent.replace("×", "").trim());
  });

  const total = document.getElementById("cart-total").textContent;
  const message = `Hello, I just made a payment!\n\nOrder details:\n- ${items.join("\n- ")}\n\nTotal: ${total}\n\nPlease find my receipt attached.`;

  const phoneNumber = "2348058012003"; // business owner WhatsApp
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
});
