export class InventoryItem {
    inventoryId: string;
    userId: string;
    ingredientName: string;
    quantity: number;
    unit: InventoryUnit;
    category: InventoryCategory;
    purchaseDate: Date;
    expirationDate: Date;
    location: InventoryLocation;
    cost: number;
    createdDate: Date;

    constructor() {
    this.inventoryId =  '';
    this.userId = '';
    this.ingredientName = '';
    this.quantity = 0;
    this.unit = '';
    this.category = '';
    this.purchaseDate = new Date();
    this.expirationDate = new Date();
    this.location = '';
    this.cost = 0;
    this.createdDate = new Date();
    }

    isExpired(): boolean {
    return new Date() > this.expirationDate;
    }

    daysUntilExpiration(): number {
    const today = new Date();
    const diff = this.expirationDate.getTime() - today.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
    }

    formattedQuantity(): string {
    return `${this.quantity} ${this.unit}`;
    }
}

// Enumerations for stricter typing
export type InventoryUnit =
    | 'pieces'
    | 'kg'
    | 'g'
    | 'liters'
    | 'ml'
    | 'cups'
    | 'tbsp'
    | 'tsp'
    | 'dozen'
    |'';

export type InventoryCategory =
    | 'Vegetables'
    | 'Fruits'
    | 'Meat'
    | 'Dairy'
    | 'Grains'
    | 'Spices'
    | 'Beverages'
    | 'Frozen'
    | 'Canned'
    | 'Other'
    | '';

export type InventoryLocation =
    | 'Fridge'
    | 'Freezer'
    | 'Pantry'
    | 'Counter'
    | 'Cupboard'
    | '';