fetch("../../public/data/products.json")
  .then((response) => response.json())
  .then((products) => {
    const grid = document.getElementById("product-grid");

    grid.innerHTML = products
      .map(
        (p) => `
        <div class="col">
          <div class="product">
            <a href="product.html?id=${p.id}"><img class="product-image" src="${p.images[0]}?_hv=2&w=400" alt="${p.name}"></a>
            <div class="product-text">
              <p class="product-price">${formatPrice(p.price)}</p>
              <p class="product-description">${p.name}</p>
              <button class="add-btn" data-id="${p.id}">Add to Cart</button>
            </div>
          </div>
        </div>`
      )
      .join("");

    grid.addEventListener("click", (event) => {
      if (event.target.classList.contains("add-btn")) {
        const product = products.find((p) => p.id == event.target.dataset.id);
        addToCart(product, 1, "");
      }
    });
  });
