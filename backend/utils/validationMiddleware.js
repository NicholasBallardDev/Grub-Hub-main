const InventoryItem = require("../models/inventoryItem");
const Recipe = require("../models/recipe");
const User = require("../models/user");
const recipe = require("../routers/recipe");

const {
    validatePassword,
    validateRole,
    validatePhone,
} = require('./helper');

/**
 * validates user registration
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * @returns Nothing on success, or rerenders the page on failure
 */
const validateUserRegistration = (req, res, next) => {
    const {
        email,
        password,
        fullname,
        role,
        phone
    } = req.body;

    
    if (!validatePassword(password)) {
        console.log("invalid Password")
        return res.status(400).json({
            error: "Password must have all of the following: (8+ chars, uppercase, lowercase, number, special char)",
            roles: User.schema.path('role').enumValues, 
        });
    }

    if (!validateRole(role)) {
        console.log(role)
        return res.status(400).json({
            error: "You must select a role",
            roles: User.schema.path('role').enumValues,
        });
    }

    
    if (!validatePhone(phone)) {
        console.log("invalid Phone")
        return res.status(400).json({
            error: "Invalid Phone Number",
            roles: User.schema.path('role').enumValues,
        });
    }

    next();
};

/**
 * validates user recipe (add and update)
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * @returns Nothing on success, or rerenders the page on failure
 */
const validateRecipe = (fileName) => async (req, res, next) => {
    const userId = req.query.userId;
    const {
        title,
        chef,
        ingredients,
        instructions,
        prepTime,
        servings,
        mealType, 
        cuisineType,
        difficulty,
    } = req.body;

    const recipes = await Recipe.find({userId: userId});
    const mealTypes = Recipe.schema.path('mealType').enumValues;
    const difficulties = Recipe.schema.path('difficulty').enumValues;
    const cuisines = Recipe.schema.path('cuisineType').enumValues;

    const reRender = (message) => {
        console.log(message);
        return res.status(400).json({
            error: message,
            formData: { ...req.body },
            mealTypes,
            difficulties,
            cuisines,
            recipes: recipes,
        });
    };

    // Title
    if (!title || title.length < 3 || title.length > 100) {
        return reRender("Title must be between 3 and 100 characters.");
    }

    // Chef
    const chefRegex = /^[A-Za-z\s\-']+$/;
    if (!chef || chef.length < 2 || chef.length > 50 || !chefRegex.test(chef)) {
        return reRender("Chef name must be 2-50 characters, letters only (spaces, hyphens, and apostrophes allowed).");
    }

    // Ingredients
    const ingredientsList = ingredients.split(',');
    if (ingredientsList.length < 1 || ingredientsList.length > 20) {
        return reRender("Ingredients must be an array with 1-20 items.");
    }
    ingredientsList.forEach(ingredient => {
        if (typeof ingredient !== "string" || ingredient.trim().length < 3) {
            return reRender(`Ingredients all must be at least 3 characters.`);
        }
    });
    
    // Instructions
    const instructionsList = instructions.split(',');
    if (instructionsList.length < 1 || instructionsList.length > 15) {
        return reRender("Instructions must be an array with 1-15 steps.");
    }

    instructionsList.forEach(instruction => {
        if (instruction.trim().length < 10) {
            return reRender(`Instruction steps must all be at least 10 characters.`);
        }
    })

    // Prep Time
    const prepTimeNum = Number(prepTime);
    if (!Number.isInteger(prepTimeNum) || prepTimeNum < 1 || prepTimeNum > 480) {
        return reRender("Prep time must be an integer between 1 and 480 minutes.");
    }

    // Servings
    const servingsNum = Number(servings);
    if (!Number.isInteger(servingsNum) || servingsNum < 1 || servingsNum > 20) {
        return reRender("Servings must be an integer between 1 and 20.");
    }

    next();
};

/**
 * validates user inventory (add and update)
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * @returns Nothing on success, or rerenders the page on failure
 */
const validateInventory = (fileName) => async(req, res, next) => {
    const { ingredientName, quantity, purchaseDate, expirationDate, cost, category, unit, location } = req.body;
    const userId = req.body.userId;
    const units = InventoryItem.schema.path('unit').enumValues;
    const categories = InventoryItem.schema.path('category').enumValues;
    const locations = InventoryItem.schema.path('location').enumValues;
    const inventory = await InventoryItem.find({userId: userId});

    const reRender = (message) => {
        console.log(message);
        return res.status(400).json({
            error: message,
            formData: { ...req.body },
            units,
            categories,
            locations,
            inventory,
        });
    };

    // Ingredient Name: 2–50 chars, letters, spaces and hyphens only
    const nameRegex = /^[A-Za-z\s\-]+$/;
    if (!ingredientName || ingredientName.length < 2 || ingredientName.length > 50 || !nameRegex.test(ingredientName)) {
        return reRender("Ingredient name must be 2-50 characters, letters only (spaces and hyphens allowed).");
    }

    // Quantity: positive 0 < number <= 9999, decimals allowed
    const quantityNum = Number(quantity);
    if (isNaN(quantityNum) || quantityNum <= 0 || quantityNum > 9999) {
        return reRender("Quantity must be a positive number greater than 0, maximum 9999.");
    }

    // Purchase Date: valid date, cannot be in the future
    const purchase = new Date(purchaseDate);
    const today = new Date();
    if (isNaN(purchase.getTime()) || purchase > today) {
        return reRender("Purchase date must be a valid date and cannot be in the future.");
    }

    // Expiration Date: valid date, after the purchase date
    const expiration = new Date(expirationDate);
    if (isNaN(expiration.getTime()) || expiration <= purchase) {
        return reRender("Expiration date must be a valid date and must be after the purchase date.");
    }

    // Cost: positive number, 0.01 <= number <= 999.99, up to 2 decimal places
    const costNum = Number(cost);
    const decimalRegex = /^\d+(\.\d{1,2})?$/;
    if (isNaN(costNum) || costNum < 0.01 || costNum > 999.99 || !decimalRegex.test(cost)) {
        return reRender("Cost must be a positive number between $0.01 and $999.99 with up to 2 decimal places.");
    }

    next();
};

/**
 * Redirects user to login page if not logged in
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * @returns redirects user to login page if not logged in
 */
const requireLogin = async (req, res, next) => {
  const userId = req.query.userId;
  const user = await User.findOne({ userId });
  if (!user) return res.redirect('/login-33861536');
  next();
};

/**
 * Redirects user to home page if trying to access recipes and not a chef
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * @returns redirects user to home page if not a chef
 */
const requireChef = async (req, res, next) => {
  const userId = req.query.userId;
  const user = await User.findOne({ userId });
  
  if (!user || user.role !== 'chef') {
    return res.redirect('/');
  }

  next();
};

/**
 * Redirects user to home page if trying to access reports and not an admin
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * @returns redirects user to home page if not an admin
 */
const requireAdmin = async (req, res, next) => {
  const userId = req.query.userId;
  const user = await User.findOne({ userId });
  
  if (!user || user.role !== 'admin') {
    return res.redirect('/');
  }

  next();
};


module.exports = {
    requireLogin,
    requireAdmin,
    requireChef,
    validateInventory,
    validateRecipe,
    validateUserRegistration
};
