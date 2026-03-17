const form = document.getElementById("product-form");
const tbody = document.getElementById("product-tbody");

let products = [
    { code: "SP001", name: "Laptop Dell XPS 15", price: 25000000 },
    { code: "SP002", name: "iPhone 15 Pro Max", price: 32900000 },
    { code: "SP003", name: "Samsung Galaxy S24 Ultra", price: 28900000 },
    { code: "SP004", name: "Tai nghe AirPods Pro 2", price: 5990000 },
    { code: "SP005", name: "Bàn phím cơ Logitech MX Keys", price: 2990000 },
    { code: "SP006", name: "Chuột không dây Logitech MX Master 3", price: 2490000 },
    { code: "SP007", name: "Màn hình Dell UltraSharp U2720Q", price: 12900000 },
    { code: "SP008", name: "MacBook Pro 14 inch M3", price: 45900000 },
    { code: "SP009", name: "iPad Pro 12.9 inch M2", price: 28900000 },
    { code: "SP010", name: "Loa Bluetooth JBL Flip 6", price: 3990000 }
];

function renderProducts() {
    tbody.innerHTML = "";

    products.forEach((p, index) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${p.code}</td>
      <td>${p.name}</td>
      <td>${p.price}</td>
      <td><div class="action-buttons">
                    <button class="btn-edit">Sửa</button>
                    <button class="btn-delete">Xóa</button>
                  </div></td>
    `;

        tbody.appendChild(tr);
    });
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const code = document.getElementById("product-code").value.trim();
    const name = document.getElementById("product-name").value.trim();
    const price = Number(document.getElementById("product-price").value);

    const newProduct = {
        code: code,
        name: name,
        price: price
    };

    products.push(newProduct);

    renderProducts();
    form.reset();
});

renderProducts();
