const id = new URLSearchParams(location.search).get("id") || 203850621;

fetch("../../public/data/products.json")
  .then((response) => response.json())
  .then((products) => {
    const product = products.find((p) => p.id == id);
    const count = product.images.length;

    document.title = product.name;
    document.getElementById("crumb-brand").textContent = product.brand;
    document.getElementById("crumb-category").textContent = product.category;
    document.getElementById("crumb-id").textContent = "Product ID: " + product.id;
    document.getElementById("mobile-name").textContent = product.name;
    document.getElementById("mobile-type").textContent = product.type;

    const radios = product.images
      .map((img, i) => `<input type="radio" name="gallery" id="pic${i + 1}" class="gallery-radio" ${i === 0 ? "checked" : ""} />`)
      .join("");

    const thumbs = product.images
      .map((img, i) => `<label for="pic${i + 1}" class="gallery-item"><img src="${img}?_hv=2&w=100" alt="Product image ${i + 1}" /></label>`)
      .join("");

    const mains = product.images
      .map((img, i) => `<img class="main-img-item main-img-${i + 1}" src="${img}?_hv=2&w=1018" alt="Product image ${i + 1}" />`)
      .join("");

    const nexts =
      count > 1
        ? product.images.map((img, i) => `<label for="pic${((i + 1) % count) + 1}" class="btn-next-image next-${i + 1}">&gt;</label>`).join("")
        : "";

    const sizes = product.sizes
      .map((s) => `<label><input type="radio" name="size" value="${s}" /><span>${s}</span></label>`)
      .join("");

    document.getElementById("product-main").innerHTML = `
      ${radios}
      <div class="carousel-gallery flex-row flex-lg-column order-4 order-lg-0">${thumbs}</div>
      <div class="featured-image order-3 order-lg-0">${mains}${nexts}</div>
      <div class="product-details order-5 order-lg-0">
        <h1 class="prod-name d-none d-lg-block">${product.name}</h1>
        <p class="item-type d-none d-lg-block">${product.type}</p>
        <p class="price">${formatPrice(product.price)}</p>
        <div class="size-chart">
          <p>Size</p>
          <a href="#">Size Chart</a>
        </div>
        <div class="size-options">${sizes}</div>
        <p class="size-note">Size sold out? Select your size to see in-stock alternatives</p>

        <div class="buy-row">
          <select class="qty" aria-label="Quantity">
            <option>1</option>
            <option>2</option>
            <option>3</option>
            <option>4</option>
            <option>5</option>
          </select>
          <button class="preorder-btn">Add to Cart</button>
        </div>

        <p class="returns">90-Day Returns <a href="#">Learn more</a></p>

        <details class="dropdown" open>
          <summary>Description</summary>
          <p>${product.description}</p>
        </details>
        <details class="dropdown">
          <summary>Details</summary>
          <ul>
            <li>Officially licensed ${product.brand} merchandise</li>
            <li>Product ID: ${product.id}</li>
          </ul>
        </details>
        <details class="dropdown">
          <summary>Shipping</summary>
          <p>Pre-order items ship once they are back in stock. See <a href="#">Delivery &amp; Shipping</a> for more information.</p>
        </details>
      </div>`;

    document.querySelector(".preorder-btn").addEventListener("click", () => {
      const chosenSize = document.querySelector('input[name="size"]:checked');
      const qty = Number(document.querySelector(".qty").value);
      addToCart(product, qty, chosenSize ? chosenSize.value : "");
    });

    document.getElementById("also-like-scroll").innerHTML = products
      .filter((p) => p.id != id)
      .map(
        (p) => `
        <div class="product">
          <a href="product.html?id=${p.id}"><img class="product-image" src="${p.images[0]}?_hv=2&w=400" alt="${p.name}" /></a>
          <div class="product-text">
            <p class="product-price">${formatPrice(p.price)}</p>
            <p class="product-description">${p.name}</p>
          </div>
        </div>`
      )
      .join("");
  });
