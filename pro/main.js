const categoryListEl = document.querySelector(".category-list");

fetch("https://dummyjson.com/products/categories")
  .then((response) => response.json())
  .then((data) => {
    for (const cat of data.slice(0, 5)) {
      // <li><a href="#">Electronics</a></li>
      const li = document.createElement("li");
      const a = document.createElement("a");

      // DummyJSON currently returns strings for categories
      // (not objects like { name, ... }), so we render the string.
      a.textContent =
        typeof cat === "string" ? cat : (cat?.name ?? String(cat));
      a.href = "#";

      a.addEventListener("click", (e) => {
        e.preventDefault();
        showProducts(cat);
      });

      li.appendChild(a);
      categoryListEl.appendChild(li);
    }
  })
  .catch((err) => {
    console.error("Failed to load categories:", err);
  });
const productsEl = document.querySelector(".product-grid");
async function showProducts(category) {
  productsEl.innerHTML = "";
  console.log("Selected category:", category);
  const response = await fetch(category.url);
  const data = await response.json();
  for (const product of data.products) {
    console.log(product);
    productsEl.innerHTML += `<a href="#" class="product-card">
          <img
            class="product-image"
            src="${product.thumbnail}"
           
          />
          <div class="product-body">
            <p class="product-title">${product.title}</p>

            <div class="price-row">
              <span class="product-price">${Number(product.price - (product.price * product.discountPercentage) / 100).toFixed(2)}</span>
              <span class="product-old-price">${product.price}</span>
            </div>

            <div class="product-meta">
              <span>Free shipping</span>
              <span>In stock</span>
            </div>
          </div>
        </a>`;
  }
}
