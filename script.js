const categories = [
  { icon: "🥦", name: "Vegetables" },
  { icon: "🍎", name: "Fruits" },
  { icon: "🥛", name: "Dairy" },
  { icon: "🍞", name: "Bakery" },
  { icon: "🍪", name: "Snacks" },
  { icon: "🧼", name: "Cleaning" },
  { icon: "🍼", name: "Baby Care" },
  { icon: "⚡", name: "Instant Food" },
];

const products = [
  { name: "Amul Gold Milk", qty: "500 ml", price: "₹34" },
  { name: "Banana Robusta", qty: "6 pcs", price: "₹42" },
  { name: "Lays Magic Masala", qty: "52 g", price: "₹20" },
  { name: "Farm Fresh Eggs", qty: "12 pcs", price: "₹78" },
  { name: "Brown Bread", qty: "400 g", price: "₹45" },
  { name: "Surf Excel Liquid", qty: "1 L", price: "₹210" },
  { name: "Tomatoes", qty: "500 g", price: "₹24" },
  { name: "Coca-Cola", qty: "750 ml", price: "₹40" },
];

const categoryContainer = document.getElementById("categories");
const productContainer = document.getElementById("products");

categoryContainer.innerHTML = categories
  .map(
    (category) => `
      <article class="category-card">
        <span>${category.icon}</span>
        ${category.name}
      </article>
    `
  )
  .join("");

productContainer.innerHTML = products
  .map(
    (product) => `
      <article class="product-card">
        <h3>${product.name}</h3>
        <p>${product.qty}</p>
        <div class="product-meta">
          <span class="price">${product.price}</span>
          <button class="add-btn">ADD</button>
        </div>
      </article>
    `
  )
  .join("");
