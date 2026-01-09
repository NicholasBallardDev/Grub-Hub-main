import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InventoryService } from '../../services/inventory.service';
import { Router } from '@angular/router';
import { RecipeService } from '../../services/recipe.service';
import { RecipeDetailView } from '../recipe-detail-view/recipe-detail-view';

@Component({
  selector: 'app-recipe-filter',
  imports: [CommonModule, FormsModule, RecipeDetailView],
  templateUrl: './recipe-filter.html',
  styleUrl: './recipe-filter.css'
})
export class RecipeFilter {
  constructor(private dbService: RecipeService, private router: Router) { }
  recipeDb: any[] = [];
  mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];
  cuisineTypes = ['Italian', 'Mexican', 'Indian', 'Thai', 'French'];
  difficulties = ['Easy', 'Medium', 'Hard'];

  selectedMealType = 'all';
  selectedCuisine = 'all';
  selectedDifficulty = 'all';
  search = '';

  @ViewChild('detailView') detailView!: RecipeDetailView

  //get recipes
  ngOnInit() {
    this.dbService.getRecipes().subscribe((data: any) => {
      this.recipeDb = data.recipes;
    });
  }

  //filter recipes based on params
  get filterRecipes(){
    return this.recipeDb.filter(recipe => {
      const matchesMealType = this.selectedMealType === 'all' || recipe.mealType === this.selectedMealType;
      const matchesCuisine = this.selectedCuisine === 'all' || recipe.cuisineType === this.selectedCuisine;
      const matchesDifficulty = this.selectedDifficulty === 'all' || recipe.difficulty === this.selectedDifficulty;

      const matchesSearch = 
        this.search === '' || 
          recipe.title.toLowerCase().includes(this.search.toLowerCase()) ||
          recipe.chef.toLowerCase().includes(this.search.toLowerCase())
      
      return matchesMealType && matchesCuisine && matchesDifficulty && matchesSearch;
    });
  }
}
