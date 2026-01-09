import { Component, ViewChild } from '@angular/core';
import { RecipeService } from '../../services/recipe.service';
import { CommonModule } from '@angular/common'
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { RecipeDetailView } from '../recipe-detail-view/recipe-detail-view';
import { ConfirmDelete } from '../confirm-delete/confirm-delete';

@Component({
  selector: 'app-recipe-list',
  imports: [CommonModule, RecipeDetailView, ConfirmDelete],
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css'
})
export class RecipeList {
  recipeDB: any[] = [];

  @ViewChild('detailView') detailView!: RecipeDetailView;
  @ViewChild('confirmDelete') confirmDelete!: ConfirmDelete;

  constructor(private dbService: RecipeService) { }

  //get recipes
  ngOnInit() {
    this.dbService.getRecipes().subscribe((data: any) => {
      this.recipeDB = data.recipes;
    });
  }

  //delete recipe on button click
  deleteRecipe(recipe: any){
      this.dbService.deleteRecipe(recipe.recipeId).subscribe({
      next: () => {
        this.recipeDB = this.recipeDB.filter(r => r.recipeId !== recipe.recipeId);
      },
      error: (err) => console.error('Delete failed:', err)
    });
  }
}
