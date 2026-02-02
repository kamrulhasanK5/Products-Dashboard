const productsDiv = document.getElementById("products");
const loader = document.getElementById("loader");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const cartCount = document.getElementById("cartCount");

let allProducts = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

cartCount.innerText = cart.length;

loader.style.display = "block";

fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    loader.style.display = "none";
    allProducts = data;
    renderProducts(data);
    loadCategories(data);
  })
  .catch(() => {
    loader.innerText = "Failed to load products";
  });

function renderProducts(products) {
  productsDiv.innerHTML = "";
  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <img src="${p.image}">
      <h3>${p.title}</h3>
      <p>$${p.price}</p>
      <button>Add to Cart</button>
    `;

    div.querySelector("button").addEventListener("click", () => {
      cart.push(p);
      localStorage.setItem("cart", JSON.stringify(cart));
      cartCount.innerText = cart.length;
      alert("Added to cart");
    });

    productsDiv.appendChild(div);
  });
}

function loadCategories(products) {
  const categories = ["all", ...new Set(products.map(p => p.category))];
  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.innerText = cat;
    categorySelect.appendChild(option);
  });
}

searchInput.addEventListener("input", filterProducts);
categorySelect.addEventListener("change", filterProducts);

function filterProducts() {
  const searchText = searchInput.value.toLowerCase();
  const category = categorySelect.value;

  let filtered = allProducts.filter(p =>
    p.title.toLowerCase().includes(searchText)
  );

  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }

  renderProducts(filtered);
}
