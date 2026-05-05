import { products } from "./products_data.js";

const grid = document.getElementById("products-grid");
const buttons = document.querySelectorAll(".cat-btn");

function renderProducts(filter = "all") {
  grid.innerHTML = "";
  const list = filter === "all" ? products : products.filter(p => p.cat === filter);
  list.forEach((p, i) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.style.animation = `fadeUp 0.7s ${i * 0.05}s both`;
    card.innerHTML = `
      <div class="product-img-wrap">
        <img class="product-img" src="${p.img}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="product-body">
        <h3 class="product-title">${p.name}</h3>
        <div class="product-price">${p.price}</div>
        <p class="product-desc">${p.desc}</p>
      </div>
    `;
    grid.appendChild(card);
  });
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.cat);
  });
});

renderProducts();

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

if (window.lucide) lucide.createIcons();
