const form = document.getElementById("checkout-form");

const patterns = {
  name: /^[A-Za-z ]{2,}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^\+?\d{10,13}$/,
  address: /^.{10,}$/,
};

const messages = {
  name: "Enter your full name using letters only.",
  email: "Enter a valid email address, e.g. name@example.com.",
  phone: "Enter a valid phone number, e.g. 03001234567 or +923001234567.",
  address: "Enter your full address (at least 10 characters).",
};

const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
document.getElementById("order-total").textContent = formatPrice(total);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let valid = true;

  for (const field in patterns) {
    const value = form.elements[field].value.trim();
    const error = document.getElementById(field + "-error");

    if (patterns[field].test(value)) {
      error.textContent = "";
    } else {
      error.textContent = messages[field];
      valid = false;
    }
  }

  if (valid) {
    const name = form.elements.name.value.trim();

    fetch("/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
      body: JSON.stringify({ items: cart }),
    }).then((response) => {
      if (response.status === 201) {
        cart = [];
        saveCart();
        document.getElementById("checkout-box").innerHTML = `
          <h2>Thank you, ${name}!</h2>
          <p>Your order has been placed.</p>
          <a class="checkout-btn" href="index.html">Continue Shopping</a>`;
      } else if (response.status === 401) {
        location.href = "../auth/login.html"; // not logged in
      } else {
        alert("Could not place the order. Please try again.");
      }
    });
  }
});
