/**
 * Pushes a preview of an inventoryItem to the DOM
 */
const recipes = JSON.parse(document.getElementById("recipes-data").textContent);
const input = document.getElementById("recipeId");
const preview = document.getElementById("recipePreview");
const deleteButton = document.getElementById("deleteButton");

input.addEventListener("input", () => {
    const recipe = recipes.find(r => r.recipeId === input.value);
    if (recipe) {
        document.getElementById("title").innerText = recipe.title;
        document.getElementById("recId").innerText = input.value;
        document.getElementById("mealType").innerText = recipe.mealType;
        document.getElementById("cuisineType").innerText = recipe.cuisineType;
        document.getElementById("difficult").innerText = recipe.difficulty;
        document.getElementById("prepTime").innerText = recipe.prepTime + " minutes";
        document.getElementById("servings").innerText = recipe.servings;
        deleteButton.disabled = false;
    } else {
        document.getElementById("title").innerText = "Not Found";
        document.getElementById("recId").innerText = "";
        document.getElementById("mealType").innerText = "";
        document.getElementById("cuisineType").innerText = "";
        document.getElementById("difficult").innerText = "";
        document.getElementById("prepTime").innerText = "";
        document.getElementById("servings").innerText = "";
        deleteButton.disabled = true;
    }
});
