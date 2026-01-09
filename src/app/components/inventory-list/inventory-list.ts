import { Component, ViewChild } from '@angular/core';
import { InventoryService } from '../../services/inventory.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { InventoryItem } from '../../models/inventory';
import { ConfirmDelete } from '../confirm-delete/confirm-delete';

@Component({
  selector: 'app-inventory-list',
  imports: [CommonModule, ConfirmDelete],
  templateUrl: './inventory-list.html',
  styleUrl: './inventory-list.css'
})

export class InventoryList {
  inventoryDB: any[] = [];
  processedInventory: any[] = [];

  @ViewChild('confirmDelete') confirmDelete!: ConfirmDelete;

  constructor(private dbService: InventoryService, private router: Router) { }

  //Get inventory data
  ngOnInit() {
    this.dbService.getInventory().subscribe((data: any) => {
      this.inventoryDB = data.inventory;
    });
  }

  //Removes item from view after deletion 
  deleteItem(item: InventoryItem){
      this.dbService.deleteInventory(item.inventoryId).subscribe({
      next: () => {
        this.inventoryDB = this.inventoryDB.filter(i => i.inventoryId !== item.inventoryId);
      },
      error: (err) => console.error('Delete failed:', err)
    });
  }

  get processInventory() {
    const now = new Date();
    const aWeek = 7 * 24 * 60 * 60 * 1000;

    let items = this.inventoryDB.map(item => {
      const expirationDate = new Date(item.expirationDate);
      const isExpired = now >= expirationDate;
      //if expiration is less than a week
      const isExpiringSoon = !isExpired && (expirationDate.getTime() - now.getTime() <= aWeek); 

      //if there is no items, we are out, if it is less than or equal to 2 we are low
      let stockStatus: 'out' | 'low' | 'ok' = 'ok';
      stockStatus = item.quantity === 0 ? 'out' : item.quantity <= 2 ? 'low' : 'ok'; 

      return {...item, isExpired, isExpiringSoon, stockStatus}
    })
    return items;
  }
}
