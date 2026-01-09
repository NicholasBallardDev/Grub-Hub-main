const recipe = require("./routers/recipe");
const inventory = require("./routers/inventory");
const user = require("./routers/user");
const User = require("./models/user");
const mongoose = require("mongoose");
const cors = require("cors");
const { validateUserRegistration, validateRecipe, validateInventory, requireChef, requireLogin } = require('./utils/validationMiddleware');

const express = require('express');
const Recipe = require("./models/recipe");
const InventoryItem = require("./models/inventoryItem");

const app = express();
app.use(express.json());
app.use(cors());
//Setup the view Engine
app.set('view engine', 'ejs');
app.set('views', './views');

app.use(express.urlencoded({ extended: true }));
const PORT_NUMBER = 8081;

//Setup the static assets directories
app.use(express.static('images'));
app.use(express.static('scripts'));
let url = "mongodb://localhost:27017/Assignment2";

async function connect() {
	await mongoose.connect(url);
}

connect();

/**
 * Home Page
 * Displays a dashboard to the user
 */
app.get("/api/dashboard-33861536", async (req, res) => {
  const userNum = await User.countDocuments();
  const recipeNum = await Recipe.countDocuments();
  const inventoryNum = await InventoryItem.countDocuments();

  const statistics = {
    recipeNum: recipeNum,
    userNum: userNum,
    inventoryNum: inventoryNum,
  }

  res.json({
    message: 'success', 
    statistics
  });
});

// ====== RECIPE ROUTES ======
app.get("/api/recipe-33861536", recipe.getAllRecipes);
app.put("/api/recipe-33861536", validateRecipe('recipe-add'), recipe.add);
app.post("/api/recipe-33861536", validateRecipe('recipe-update'), recipe.update);
app.delete("/api/recipe/:id-33861536", recipe.deleteById);
app.get("/api/recommend-recipe-33861536", recipe.recommendRecipes)

// ====== INVENTORY ROUTES ======
app.get("/api/inventory-33861536", inventory.getAllInventory);
app.put("/api/inventory-33861536",validateInventory('inventory-add'), inventory.add);
app.post("/api/inventory-33861536",validateInventory('inventory-update'), inventory.update);
app.delete("/api/inventory/:id-33861536", inventory.deleteById);

// ====== USER ROUTES ======
app.post("/api/register-33861536", validateUserRegistration, user.register);
app.post("/api/login-33861536", user.login);

app.listen(PORT_NUMBER, () => {
    console.log(`Student Registry running at http://localhost:${PORT_NUMBER}`);
});