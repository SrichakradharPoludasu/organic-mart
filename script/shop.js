const productsContainer = document.getElementById("displayProducts");
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

async function fetchData() {
  try {
    const response = await fetch("https://dummyjson.com/products?limit=20");
    const data = await response.json();
    displayProducts(data.products);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

fetchData();

// Display products
function displayProducts(products) {
  productsContainer.innerHTML = "";
  products.slice(0, 9).forEach((product) => {
    const isInWishlist = wishlist.some((item) => item.id === product.id); 
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <div class="image-container">
        <img src="${product.thumbnail}" alt="${product.title}">
      </div>
      <div class="Description">
        <div class="title">${product.title}</div>
        <div class="About">${product.description.substring(0, 50)}...</div>
      </div>
      <div class="cta-container">
        <div class="price">$${product.price}</div>
        <button class="add-to-cart"><i class="fas fa-shopping-bag"></i></button>
        <button class="add-to-wishlist">
          <i class="fas fa-heart" style="color:${isInWishlist ? "red" : "black"}"></i>
        </button>
      </div>
    `;
    
    // Add to Cart button
    card.querySelector(".add-to-cart").addEventListener("click", (event) => {
      event.stopPropagation();
      addToCart(product);
    });

    // Add to Wishlist button
    card.querySelector(".add-to-wishlist").addEventListener("click", (event) => {
      event.stopPropagation();
      addToWishlist(product, event.currentTarget);
    });

    productsContainer.appendChild(card);
  });
  updateCartCount();
  updateWishlistCount();
}

// Add to Cart
function addToCart(product) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    showNotification("This product is already in your cart!", "error");
    return; 
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      quantity: 1
    });
    showNotification("Product added to your cart!", "success");
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Add to Wishlist
function addToWishlist(product, btn) {
  const exists = wishlist.find((item) => item.id === product.id);
  if (!exists) {
    wishlist.push(product);
    btn.querySelector("i").style.color = "red";
    showNotification("Product added to wishlist!", "success");
  } else {
    showNotification("This product is already in your wishlist!", "error");
    return;
  }
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  updateWishlistCount();
}

// Update Cart Number
function updateCartCount() {
  const cartCountEl = document.getElementById("cartCount");
  if (cartCountEl) {
    cartCountEl.textContent = cart.length;
  }
}

// Update Wishlist Number
function updateWishlistCount() {
  const wishCountEl = document.getElementById("wishlistCount");
  if (wishCountEl) {
    wishCountEl.textContent = wishlist.length;
  }
}

// Toast Notification
function showNotification(message, type) {
  const notification = document.createElement("div");
  notification.className = `toast ${type}`;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 2000);
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  updateWishlistCount();
});