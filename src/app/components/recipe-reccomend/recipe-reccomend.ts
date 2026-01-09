import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RecipeService } from '../../services/recipe.service';
import { InventoryService } from '../../services/inventory.service';
import { InventoryItem } from '../../models/inventory';
import { RecipeDetailView } from '../recipe-detail-view/recipe-detail-view';

@Component({
  selector: 'app-recipe-reccomend',
  imports: [FormsModule, CommonModule, RecipeDetailView],
  templateUrl: './recipe-reccomend.html',
  styleUrl: './recipe-reccomend.css'
})
export class RecipeReccomend implements OnInit{
  recommendedRecipes: any[] = [];
  inventory: any[] = [];
  userId: string = '';

  @ViewChild('detailView') detailView!: RecipeDetailView

  constructor(private dbService: RecipeService, private inventoryService: InventoryService) {}

  ngOnInit(): void {
    this.dbService.getRecommendations().subscribe((data: any) => {
      this.recommendedRecipes = data.recipes;
    })

    this.inventoryService.getInventory().subscribe((data: any) => {
      this.inventory = data.inventory.map((item: InventoryItem) => item.ingredientName.toLowerCase());
    })
    console.log(this.inventory)
  }
}
