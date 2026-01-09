import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Recipe } from '../../models/recipe';

@Component({
  selector: 'app-recipe-detail-view',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './recipe-detail-view.html',
  styleUrl: './recipe-detail-view.css'
})
export class RecipeDetailView {
  @Input() recipe!: Recipe;
  showModal = false;

  open(recipe: Recipe) {
    this.recipe = recipe;
    this.showModal = true;
  }

  close() {
    this.showModal = false;
  }
}
