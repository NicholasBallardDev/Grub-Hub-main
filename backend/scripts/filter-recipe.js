/**
 * Filters recipes, and displays recipes to the screen within cards
 */
document.addEventListener('DOMContentLoaded', () => {
    const recipes = JSON.parse(document.getElementById("recipes-data").textContent);

    const filters = {
        mealType: 'all',
        cuisineType: 'all',
        difficulty: 'all'
    };

    const dropdownFilter = document.querySelectorAll('select.filter-btn');
    const recipeList = document.getElementById('recipe-list');
    const template = document.getElementById('recipe-card-template');

    const renderRecipes = (recipes) => {
        recipeList.innerHTML = ''; 
        if (recipes.length === 0) {
            recipeList.innerHTML = '<p class="text-center text-muted col-12">No recipes found matching the selected filters.</p>';
            return;
        }

        recipes.forEach(recipe => {
            //card data
            const clone = document.importNode(template.content, true);
            clone.querySelector('[data-recipe-title]').textContent = recipe.title;
            clone.querySelector('[data-recipe-meal-type]').textContent = recipe.mealType.charAt(0).toUpperCase() + recipe.mealType.slice(1);
            clone.querySelector('[data-recipe-cuisine-type]').textContent = recipe.cuisineType.charAt(0).toUpperCase() + recipe.cuisineType.slice(1);
            clone.querySelector('[data-recipe-difficulty]').textContent = recipe.difficulty.charAt(0).toUpperCase() + recipe.difficulty.slice(1);
            clone.querySelector('[data-recipe-chef]').textContent = recipe.chef;
            clone.querySelector('[data-recipe-prep-time]').textContent = recipe.prepTime;
            clone.querySelector('[data-recipe-servings]').textContent = recipe.servings;
            
            //showing ingredients
            const ingredientsList = clone.querySelector('[data-recipe-ingredients]');
            ingredientsList.innerHTML = '';
            recipe.ingredients.forEach(ingredient => {
                const li = document.createElement('li');
                li.textContent = ingredient;
                ingredientsList.appendChild(li);
            });
            
            recipeList.appendChild(clone);
        });
    };

    const filterAndRender = () => {
        const filteredRecipes = recipes.filter(recipe => {
            const matchMealType = filters.mealType === 'all' || recipe.mealType === filters.mealType;
            const matchCuisine = filters.cuisineType === 'all' || recipe.cuisineType === filters.cuisineType;
            const matchDifficulty = filters.difficulty === 'all' || recipe.difficulty === filters.difficulty;
            return matchMealType && matchCuisine && matchDifficulty;
        });
        renderRecipes(filteredRecipes);
    };

    // Check for change in dropdown
    dropdownFilter.forEach(dropdown => {
        dropdown.addEventListener('change', (event) => {
            const filter = event.target.name;
            const value = event.target.value;
            filters[filter] = value;
            filterAndRender();
        });
    });

    filterAndRender();
    });