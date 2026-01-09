const mongoose = require('mongoose');

const InventoryItemSchema = new mongoose.Schema({
    inventoryId: {
        type: String,
        required: true,
        unique: true,
        match: [/^I-\d{5}$/, 'Invalid inventoryId format. It must be "I-" followed by 5 digits (e.g., I-12345).']
    },
    userId: {
        type: String,
        required: true,
        match: [/^U-\d{5}$/, 'Invalid recipeId format. It must be "U-" followed by 5 digits (e.g., U-12345).']
    },
    ingredientName: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        min: [0, 'quantity must be a non-negative number.']
    },
    unit: {
        type: String,
        required: true,
        enum: ["pieces", "kg", "g", "liters", "ml", "cups", "tbsp", "tsp", "dozen"],
    },
    category: {
        type: String,
        required: true,
        enum: ["Vegetables", "Fruits", "Meat", "Dairy", "Grains", 
            "Spices", "Beverages", "Frozen", "Canned", "Other"],
    },
    purchaseDate: {
        type: Date,
        required: true
    },
    expirationDate: {
        type: Date,
        required: true
    },
    location: {
        type: String,
        required: true,
        enum: ["Fridge", "Freezer", "Pantry", "Counter", "Cupboard"],
    },
    cost: {
        type: Number,
        required: true,
        min: [0, 'cost must be a non-negative number.']
    },
    createdDate: {
        type: Date,
        required: true,
        default: Date.now
    }
});


const InventoryItem = mongoose.model('InventoryItem', InventoryItemSchema);


module.exports = InventoryItem;