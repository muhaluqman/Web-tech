const express = require('express');
const app = express();

const products = [
  {
    id: 1,
    name: "Oracle Red Bull Racing 2026 Team Full Zip Hoodie - Unisex",
    price: 76.0,
    image: "https://images.footballfanatics.com/red-bull-racing/oracle-red-bull-racing-2026-team-full-zip-hoodie-unisex_ss5_p-203284852+u-giqeakh89roz4j8km2s3+v-f1iofm5cjtgnecprdol8.jpg?_hv=2&w=400"
  },
  {
    id: 2,
    name: "Oracle Red Bull Racing 2026 Team Set Up Polo",
    price: 100.8,
    image: "https://images.footballfanatics.com/red-bull-racing/oracle-red-bull-racing-2026-team-set-up-polo_ss5_p-203284846+u-rl80itriba1kzjsfhgrx+v-dq0yskqigutewtqdsetq.jpg?_hv=2&w=400"
  },
  {
    id: 3,
    name: "Max Verstappen Red Bull Racing 2026 Orange Lion Helmet - 1:4 Model",
    price: 92.0,
    image: "https://images.footballfanatics.com/red-bull-racing/oracle-red-bull-racing-max-verstappen-1:4-2026-orange-helmet_ss5_p-204169263+u-fg5vxder5s6vkjprsjh7+v-ohwl7w9werzax4swo9gp.jpg?_hv=2&w=400"
  },
  {
    id: 4,
    name: "Oracle Red Bull Racing Classic Racing Jacket - Unisex",
    price: 166.4,
    image: "https://images.footballfanatics.com/red-bull-racing/oracle-red-bull-racing-classic-racing-jacket-unisex_ss5_p-203495680+u-6pwhr2a5mqklfdiwrdmm+v-qru7h6d6cvnwbzpcdbij.jpg?_hv=2&w=400"
  },
  {
    id: 5,
    name: "McLaren Special Edition Singapore Driver Tee - Unisex",
    price: 119.0,
    image: "https://images.footballfanatics.com/mclaren-f1-team/mclaren-special-edition-singapore-driver-tee-unisex_ss5_p-203850621+pv-1+u-fa140de0z4tuognc03l6+v-0jjksyn99schv1mde9yv.jpg?_hv=2&w=400"
  }
];

app.get('/api/products', (req, res) => {
  res.status(200).json(products);
});

app.use(express.static(__dirname));

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
