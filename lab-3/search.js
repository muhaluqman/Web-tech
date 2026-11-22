const products = [
  "Oracle Red Bull Racing 2026 Team Full Zip Hoodie",
  "Oracle Red Bull Racing 2026 Team Set Up Polo",
  "Max Verstappen Orange Lion Helmet 1:4 Model",
  "Oracle Red Bull Racing Classic Racing Jacket",
  "McLaren Special Edition Singapore Driver Tee",
  "Scuderia Ferrari 2026 Team Cap",
  "Mercedes-AMG Petronas F1 Team T-Shirt",
  "Aston Martin Aramco Team Polo",
  "Williams Racing Austin Special Cap",
  "Audi F1 Team Mug",
];

const input = document.getElementById("q");
const list = document.getElementById("results");
const count = document.getElementById("count");

function render() {
  const term = input.value.trim().toLowerCase();
  const matches = products.filter((name) => name.toLowerCase().includes(term));

  list.innerHTML = matches.map((name) => `<li>${name}</li>`).join("");
  count.textContent = matches.length
    ? `${matches.length} of ${products.length} products`
    : `No products match “${input.value.trim()}”.`;
}

input.addEventListener("input", render);
render();
