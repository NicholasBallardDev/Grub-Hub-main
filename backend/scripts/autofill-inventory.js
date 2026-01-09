/**
 * Autofills recipe values in a form
 */

const inventory = JSON.parse(document.getElementById("inventory-data").textContent);
const input = document.getElementById("inventoryId");
const preview = document.getElementById("inventoryPreview");
const updateButton = document.getElementById("updateButton");

function formatDate(date) {
    return date.split('T')[0];
}

updateButton.disabled = true;

input.addEventListener("input", () => {
    const item = inventory.find(i => i.inventoryId === input.value);
    if (item) {
        console.log(typeof item.purchaseDate)
        document.getElementById("ingredientName").value = item.ingredientName;
        document.getElementById("quantity").value = item.quantity;
        document.getElementById("unit").value = item.unit;
        document.getElementById("purchaseDate").value = formatDate(item.purchaseDate);
        document.getElementById("category").value = item.category;
        document.getElementById("expirationDate").value = formatDate(item.expirationDate);
        document.getElementById("location").value = item.location;
        document.getElementById("cost").value = item.cost;
        updateButton.disabled = false;
    } else {
        document.getElementById("ingredientName").value = "Not Found";
        document.getElementById("quantity").value = "";
        document.getElementById("unit").value = "";
        document.getElementById("purchaseDate").value = "";
        document.getElementById("category").value = "";
        document.getElementById("expirationDate").value = "";
        document.getElementById("location").value = "";
        document.getElementById("cost").value = "";
        updateButton.disabled = true;
    }
});
