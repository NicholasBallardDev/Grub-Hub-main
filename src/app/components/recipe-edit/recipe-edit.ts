import { Component } from '@angular/core';
import { CUISINES, DIFFICULTIES, MEALTYPES, Recipe } from '../../models/recipe';
import { RecipeService } from '../../services/recipe.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recipe-edit',
  imports: [FormsModule, CommonModule],
  standalone: true,
  templateUrl: './recipe-edit.html',
  styleUrl: './recipe-edit.css'
})
export class RecipeEdit {
  recipe: Recipe = new Recipe;
  recipes: any[] = [];
  error: string = "";
  cuisines: string[] = CUISINES;
  mealTypes: string[] = MEALTYPES;
  difficulties: string[] = DIFFICULTIES;
  constructor(private recipeService: RecipeService, private router: Router){}

  //Get recipes and user
  ngOnInit() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.recipe.userId = user.userId || '';

    this.recipeService.getRecipes().subscribe({
      next: (res: any) => {
        this.recipes = res.recipes;
      },
      error: (err) => {
        console.error('Failed to load recipes:', err);
      }
    })
  }

  //edit recipe on success
  editRecipe() {
    this.recipeService.editRecipe(this.recipe).subscribe( {
      next: (res) => {
          console.log('Recipe added:', res);
          this.router.navigate(['recipe-list']);
        },
      error: (err) => {
        console.error('Validation failed:', err);

        if (err.error && err.error.error) {
          console.error('Custom error:', err.error.error);
          this.error = err.error.error;
        }
      }})
  };

  //Autofill recipe
  onRecipeIdChange() {
    const selected = this.recipes.find(r => r.recipeId === this.recipe.recipeId);
    if (selected) {
      this.recipe = {
        ...selected,
        ingredients: Array.isArray(selected.ingredients) ? selected.ingredients.join(', ') : selected.ingredients,
        instructions: Array.isArray(selected.instructions) ? selected.instructions.join(', ') : selected.instructions
      };
    }
  }
}
