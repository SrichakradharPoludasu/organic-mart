let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Container (ensure wishlist.html has: <div id="wishlistItems"></div>)
const wishlistContainer = document.getElementById("wishlistItems");

// Badge counts (handle both markup styles: sibling <sup> or nested)
const wishlistCount =
  document.querySelector(".fa-heart + sup") ||
  document.querySelector(".fa-heart sup");

const cartCount =
  document.querySelector(".fa-cart-plus + sup") ||
  document.querySelector(".fa-cart-plus sup");

function updateCounts() {
  if (wishlistCount) wishlistCount.innerText = wishlist.length;
  if (cartCount)
    cartCount.innerText = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
}

function showNotification(message) {
  const notif = document.createElement("div");
  notif.className = "side-notification";
  notif.innerText = message;
  document.body.appendChild(notif);
  // enter
  requestAnimationFrame(() => notif.classList.add("show"));
  // leave
  setTimeout(() => {
    notif.classList.remove("show");
    setTimeout(() => notif.remove(), 300);
  }, 2000);
}

function firstImage(item) {
  if (Array.isArray(item.images) && item.images.length) return item.images[0];
  if (item.thumbnail) return item.thumbnail;
  return "placeholder.jpg";
}

function renderWishlist() {
  if (!wishlistContainer) {
    console.warn('Missing #wishlistItems container on this page.');
    return;
  }

  wishlistContainer.innerHTML = "";

  if (!wishlist.length) {
    wishlistContainer.innerHTML = "<p>Your wishlist is empty.</p>";
    updateCounts();
    return;
  }

  wishlist.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "wishlist-item";
    div.innerHTML = `
      <img src="${firstImage(item)}" alt="${item.title}" width="100">
      <h3>${item.title}</h3>
      <p>$${item.price}</p>
      <button class="add-to-cart">Add to Cart</button>
      <button class="remove">Remove</button>
    `;

    // Add to Cart: increment if exists, else push with quantity
    div.querySelector(".add-to-cart").addEventListener("click", () => {
      const existingIndex = cart.findIndex(c => c.id === item.id);
      if (existingIndex > -1) {
        cart[existingIndex].quantity = (cart[existingIndex].quantity || 1) + 1;
      } else {
        cart.push({
          id: item.id,
          title: item.title,
          price: Number(item.price),
          images: item.images || [firstImage(item)],
          quantity: 1
        });
      }
      localStorage.setItem("cart", JSON.stringify(cart));

      // remove from wishlist
      wishlist.splice(index, 1);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));

      renderWishlist();
      updateCounts();
      showNotification(`${item.title} added to cart!`);
    });

    // Remove from wishlist
    div.querySelector(".remove").addEventListener("click", () => {
      const removed = wishlist.splice(index, 1)[0];
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      renderWishlist();
      updateCounts();
      showNotification(`${removed.title} removed from wishlist!`);
    });

    wishlistContainer.appendChild(div);
  });

  updateCounts();
}

// initial render
renderWishlist();