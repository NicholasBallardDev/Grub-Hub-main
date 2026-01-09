const mongoose = require('mongoose');


const RecipeSchema = new mongoose.Schema({
    recipeId: {
        type: String,
        required: true,
        unique: true,
        match: [/^R-\d{5}$/, 'Invalid recipeId format. It must be "R-" followed by 5 digits (e.g., R-12345).']
    },
    title: {
        type: String,
        required: true,
    },
    userId: {
        type: String,
        required: true,
        match: [/^U-\d{5}$/, 'Invalid userId format. It must be "U-" followed by 5 digits (e.g., U-12345).'],
        ref: "User",
    },
    chef: {
        type: String,
        required: true,
    },
    ingredients: {
        type: [String],
        required: true,
        validate: {
            validator: (v) => v.length > 0,
            message: 'ingredients must be a non-empty array of strings.'
        }
    },
    instructions: {
        type: [String],
        required: true,
        validate: {
            validator: (v) => v.length > 0,
            message: 'instructions must be a non-empty array of strings.'
        }
    },
    mealType: {
        type: String,
        required: true,
        enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack']
    },
    cuisineType: {
        type: String,
        required: true,
        enum: ["Italian", "Asian", "Mexican", "American", "French", "Indian", "Mediterranean", "Other"]
    },
    prepTime: {
        type: Number,
        required: true,
        min: [0, 'prepTime must be a non-negative number.']
    },
    difficulty: {
        type: String,
        required: true,
        enum: ['Easy', 'Medium', 'Hard']
    },
    servings: {
        type: Number,
        required: true,
        min: [1, 'servings must be a positive number.']
    },
    createdDate: {
        type: Date,
        required: true,
        default: Date.now
    }
});


const Recipe = mongoose.model('Recipe', RecipeSchema);

module.exports = Recipe;
