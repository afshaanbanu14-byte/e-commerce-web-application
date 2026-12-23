// Check login
const user = JSON.parse(localStorage.getItem("loggedInUser"));

if (!user) {
    window.location.href = "index.html";
}

// Product storage
let products = JSON.parse(localStorage.getItem("products")) || [];

const productForm = document.getElementById("productForm");
const productTable = document.getElementById("productTable");

// Display Products
function displayProducts() {

    productTable.innerHTML = "";

    products.forEach((product, index) => {

        const row = document.createElement("tr");

        const values = [
            index + 1,
            product.name,
            "₹" + product.price,
            product.stock
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actions = document.createElement("td");

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.onclick = () => deleteProduct(index);

        actions.appendChild(deleteBtn);
        row.appendChild(actions);

        productTable.appendChild(row);
    });
}

// Add Product
productForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const product = {
        name: document.getElementById("productName").value.trim(),
        price: Number(document.getElementById("productPrice").value),
        stock: Number(document.getElementById("productStock").value)
    };

    if (
        !product.name ||
        !Number.isFinite(product.price) ||
        product.price <= 0 ||
        !Number.isInteger(product.stock) ||
        product.stock < 0
    ) {
        alert("Please enter valid product details.");
        return;
    }

    products.push(product);

    localStorage.setItem("products", JSON.stringify(products));

    alert("Product added successfully!");

    productForm.reset();

    displayProducts();
});

// Delete Product
function deleteProduct(index) {

    if (confirm("Are you sure you want to delete this product?")) {

        products.splice(index, 1);

        localStorage.setItem("products", JSON.stringify(products));

        displayProducts();

        alert("Product deleted successfully!");
    }
}

// Logout
function logout() {
    localStorage.removeItem("loggedInUser");
}

// Initial Display
displayProducts();