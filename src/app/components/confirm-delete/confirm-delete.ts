import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-delete',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirm-delete.html',
  styleUrls: ['./confirm-delete.css']
})

/**
 * Modal for recipe/inventory deletion
 */
export class ConfirmDelete {
  showModal = false;
  item: any;

  @Output() confirmed = new EventEmitter<any>();

  open(item: any) {
    this.item = item;
    this.showModal = true;
  }

  close() {
    this.showModal = false;
  }

  confirm() {
    this.confirmed.emit(this.item);
    this.close();
  }
}
