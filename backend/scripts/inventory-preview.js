/**
 * Pushes a preview of an inventoryItem to the DOM
 */
const inventory = JSON.parse(document.getElementById("inventory-data").textContent);
const input = document.getElementById("inventoryId");
const preview = document.getElementById("inventoryPreview");
const deleteButton = document.getElementById("deleteButton");

input.addEventListener("input", () => {
    const item = inventory.find(i => i.inventoryId === input.value);
    if (item) {
        document.getElementById("ingredientName").innerText = item.ingredientName;
        document.getElementById("invId").innerText = input.value;
        document.getElementById("quantity").innerText = item.quantity + " " + item.unit;
        document.getElementById("purchaseDate").innerText = item.purchaseDate;
        document.getElementById("category").innerText = item.category;
        document.getElementById("expirationDate").innerText = item.expirationDate;
        document.getElementById("cost").innerText = "$" + item.cost;
        deleteButton.disabled = false;
    } else {
        document.getElementById("ingredientName").innerText = "Not Found";
        document.getElementById("invId").innerText = "";
        document.getElementById("quantity").innerText = "";
        document.getElementById("purchaseDate").innerText = "";
        document.getElementById("category").innerText = "";
        document.getElementById("expirationDate").innerText = "";
        document.getElementById("cost").innerText = "";
        deleteButton.disabled = true;
    }
});
