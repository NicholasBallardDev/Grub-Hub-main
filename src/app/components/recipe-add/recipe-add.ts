import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Recipe, CUISINES, MEALTYPES, DIFFICULTIES } from '../../models/recipe';
import { RecipeService } from '../../services/recipe.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recipe-add',
  imports: [FormsModule],
  templateUrl: './recipe-add.html',
  styleUrl: './recipe-add.css'
})

export class RecipeAdd {
  recipe: Recipe = new Recipe;
  error: string = "";
  cuisines: string[] = CUISINES;
  mealTypes: string[] = MEALTYPES;
  difficulties: string[] = DIFFICULTIES;

  constructor(private recipeService: RecipeService, private router: Router){}

  //get user
  ngOnInit() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.recipe.userId = user.userId || '';
    console.log(user.userId)
  }

  //add recipe on success
  addRecipe() {
    this.recipeService.addRecipe(this.recipe).subscribe( {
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
      
    }});
    }
}
