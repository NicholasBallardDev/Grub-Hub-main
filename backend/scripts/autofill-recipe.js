/**
 * Autofills recipe values in a form
 */
const recipes = JSON.parse(document.getElementById("recipes-data").textContent);
const input = document.getElementById("recipeId");
const preview = document.getElementById("recipePreview");
const updateButton = document.getElementById("updateButton");

updateButton.disabled = true;

input.addEventListener("input", () => {
    const recipe = recipes.find(r => r.recipeId === input.value);
    if (recipe) {
        document.getElementById("title").value = recipe.title;
        document.getElementById("chef").value = recipe.chef;
        document.getElementById("mealType").value = recipe.mealType;
        document.getElementById("cuisineType").value = recipe.cuisineType;
        document.getElementById("difficulty").value = recipe.difficulty;
        document.getElementById("prepTime").value = recipe.prepTime;
        document.getElementById("servings").value = recipe.servings;
        document.getElementById("ingredients").value = recipe.ingredients.join(',');
        document.getElementById("instructions").value = recipe.instructions.join(',');
        updateButton.disabled = false;
    } else {
        document.getElementById("title").value = "Not Found";
        document.getElementById("chef").value = "";
        document.getElementById("mealType").value = "";
        document.getElementById("cuisineType").value = "";
        document.getElementById("difficulty").value = "";
        document.getElementById("prepTime").value = "";
        document.getElementById("servings").value = "";
        document.getElementById("ingredients").value = "";
        document.getElementById("instructions").value = "";
        updateButton.disabled = true;
    }
});
