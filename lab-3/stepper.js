const MIN = 1;
const MAX = 4;
let qty = 1;

const out = document.getElementById("qty");
const dec = document.getElementById("dec");
const inc = document.getElementById("inc");

function render() {
  out.textContent = qty;
  dec.disabled = qty <= MIN;
  inc.disabled = qty >= MAX;
}

dec.addEventListener("click", () => {
  if (qty > MIN) qty--;
  render();
});
inc.addEventListener("click", () => {
  if (qty < MAX) qty++;
  render();
});

render();
