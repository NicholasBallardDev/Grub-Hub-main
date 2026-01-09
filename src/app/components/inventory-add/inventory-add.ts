import { Component } from '@angular/core';
import { InventoryItem } from '../../models/inventory';
import { InventoryService } from '../../services/inventory.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inventory-add',
  imports: [FormsModule, CommonModule],
  templateUrl: './inventory-add.html',
  styleUrl: './inventory-add.css'
})

/**
 * Component for adding items to inventory
 */
export class InventoryAdd {
  item: InventoryItem = new InventoryItem;
  error: string = "";
  constructor(private inventoryService: InventoryService, private router: Router){}

  //Get user Id to allocate owner
  ngOnInit() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.item.userId = user.userId || '';
  }

  /**
   * Adds recipe on success
   * Throws an error on failure
   */
  addInventory() {
    this.inventoryService.addInventory(this.item).subscribe( {
      next: (res) => {
          this.error = "";
          this.router.navigate(['inventory-list']);
        },
      error: (err) => {
        console.error('Validation failed:', err);
        console.log('Validation failed:', err.error.error);
        if (err.error && err.error.error) {
          this.error = err.error.error;
          console.log("Error property set to:", this.error);
        }
      
    }});
    }
}
