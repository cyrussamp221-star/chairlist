const API = "http://localhost:3000/products";

/* LOAD */
async function loadProducts() {
  const res = await fetch(API);
  const data = await res.json();

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach(p => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${p.name} - ₱${p.price} - Stock: ${p.stock}
      <button onclick="deleteProduct(${p.id})">Delete</button>
    `;

    list.appendChild(li);
  });
}

/* ADD */
async function addProduct() {
  const product = {
    name: document.getElementById("name").value,
    category: document.getElementById("category").value,
    price: Number(document.getElementById("price").value),
    stock: Number(document.getElementById("stock").value)
  };

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  });

  loadProducts();
}

/* DELETE */
async function deleteProduct(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  loadProducts();
}