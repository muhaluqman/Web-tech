const cartItems = document.getElementById("cart-items");

function renderCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cartItems.innerHTML = cart
      .map(
        (item, index) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div class="cart-item-info">
            <p class="cart-item-name">${item.name}</p>
            <p class="cart-item-price">${formatPrice(item.price)}</p>
            ${item.size ? `<p class="cart-item-size">Size: ${item.size}</p>` : ""}
            <input class="qty" type="number" min="1" value="${item.qty}" data-index="${index}" aria-label="Quantity" />
          </div>
          <button class="remove-btn" data-index="${index}" aria-label="Remove item">&times;</button>
        </div>`
      )
      .join("");
  }

  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("item-count").textContent = itemCount;
  document.getElementById("cart-total").textContent = formatPrice(total);
}

cartItems.addEventListener("change", (event) => {
  cart[event.target.dataset.index].qty = Math.max(1, Number(event.target.value));
  saveCart();
  renderCart();
});

cartItems.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove-btn")) {
    cart = cart.filter((item, index) => index != event.target.dataset.index);
    saveCart();
    renderCart();
  }
});

renderCart();
