import { Component } from '@angular/core';
import { InventoryItem } from '../../models/inventory';
import { InventoryService } from '../../services/inventory.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inventory-edit',
  imports: [FormsModule, CommonModule],
  templateUrl: './inventory-edit.html',
  styleUrl: './inventory-edit.css'
})

/**
 * Edit inventory
 */
export class InventoryEdit {
  item: InventoryItem = new InventoryItem;
  inventory: any[] = [];
  error: string = "";
  locations: string[] = ["Fridge", "Freezer", "Pantry", "Counter", "Cupboard"];
  categories: string[] = ["Vegetables", "Fruits", "Meat", "Dairy", "Grains", "Spices", "Beverages", "Frozen", "Canned", "Other"];
  units: string[] = ["pieces", "kg", "g", "liters", "ml", "cups", "tbsp", "tsp", "dozen"];
  constructor(private inventoryService: InventoryService, private router: Router){}

  //Gets inventory for autofill
  ngOnInit() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.item.userId = user.userId || '';

    this.inventoryService.getInventory().subscribe({
      next: (res: any) => {
        this.inventory = res.inventory;
      },
      error: (err) => {
        console.error('Failed to load recipes:', err);
      }
    })
  }

  //Updates inventory on success, throws an error on failure
  editInventory() {
    this.inventoryService.editInventory(this.item).subscribe( {
      next: (res) => {
          console.log('Recipe added:', res);
          this.router.navigate(['inventory-list']);
        },
      error: (err) => {
        console.error('Validation failed:', err);

        if (err.error && err.error.error) {
          console.error('Custom error:', err.error.error);
          this.error = err.error.error;
        }
      }})
  };

  onInventoryIdChange() {
    const selected = this.inventory.find(i => i.inventoryId === this.item.inventoryId);
    if (selected) {
      this.item = {
        ...selected,
        ingredients: Array.isArray(selected.ingredients) ? selected.ingredients.join(', ') : selected.ingredients,
        instructions: Array.isArray(selected.instructions) ? selected.instructions.join(', ') : selected.instructions
      };
    }
  }
}
