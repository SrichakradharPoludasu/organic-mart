document.addEventListener("DOMContentLoaded", () => {
  const userArea = document.getElementById("userArea");
  const activeUser = JSON.parse(localStorage.getItem("activeUser"));

  if (activeUser) {
    // Show Logout button if logged in
    userArea.innerHTML = `
      <button id="logoutBtn">Logout</button>
    `;

    document.getElementById("logoutBtn").addEventListener("click", () => {
      localStorage.removeItem("activeUser");
      localStorage.removeItem("cart");
      localStorage.removeItem("wishlist");
      window.location.href = "./login-form.html"; // redirect to login page
    });
  } else {
    // Show user icon if not logged in
    userArea.innerHTML = `
      <a href="./login-form.html">
        <button><i class="fa-solid fa-users"></i></button>
      </a>
    `;
  }
});