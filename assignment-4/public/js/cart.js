let cart = JSON.parse(localStorage.getItem("cart")) || [];

function formatPrice(amount) {
  return "US$" + amount.toFixed(2);
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart-count").forEach((badge) => {
    badge.textContent = count;
  });
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(product, qty, size) {
  const existing = cart.find((item) => item.id === product.id && item.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0] + "?_hv=2&w=200",
      size: size,
      qty: qty,
    });
  }
  saveCart();
}

updateCartCount();

// Header link: "Sign In" goes to the login page, "Sign Out" removes the token.
document.querySelectorAll(".sign-in").forEach((link) => {
  if (localStorage.getItem("token")) {
    link.textContent = "Sign Out";
    link.addEventListener("click", (event) => {
      event.preventDefault();
      localStorage.removeItem("token");
      location.reload();
    });
  }
});
