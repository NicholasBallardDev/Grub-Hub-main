const InventoryItem = require("../models/inventoryItem");
const Recipe = require("../models/recipe");
const User = require("../models/user");
const { convertStringToNumber, formatDate } = require("../utils/helper");

module.exports = {
  // GET /recipe-33861536
  getAllRecipes: async (req, res) => {
    const userId = req.query.userId;
    const recipes = await Recipe.find({userId: userId});
    const formattedRecipes = recipes.map(recipe => ({
      ...recipe.toObject(),
      createdDate: formatDate(recipe.createdDate),
    }))
    res.json({ recipes: formattedRecipes });
  },

  // PUT /add-recipe-33861536
  add: async (req, res) => {
    const userId = req.body.userId;
    const user = await User.findOne({ userId });
    try {
      const lastRecipe = await Recipe.findOne().sort({ recipeId: -1 });
      const nextId = lastRecipe
        ? (parseInt(lastRecipe.recipeId.substring(2)) + 1).toString().padStart(5, "0")
        : "00001";
      const recipeId = `R-${nextId}`;
      duplicate = await Recipe.findOne({userId: userId, title: req.body.title})

      if (!duplicate){
        const newRecipe = new Recipe({
          recipeId,
          title: req.body.title,
          chef: req.body.chef,
          ingredients: req.body.ingredients.split(',').map(s => s.trim()),
          instructions: req.body.instructions.split(',').map(s => s.trim()),
          mealType: req.body.mealType,
          cuisineType: req.body.cuisineType,
          prepTime: convertStringToNumber(req.body.prepTime),
          difficulty: req.body.difficulty,
          servings: convertStringToNumber(req.body.servings),
          userId: userId,
        });

        await newRecipe.save();
        res.json({ recipe: newRecipe });
      } else {
        throw new Error(`Item with title ${duplicate.title} is already in the database`)
      }
    } catch (error) {
      console.error(error.message);
      const mealTypes = Recipe.schema.path('mealType').enumValues;
      const difficulties = Recipe.schema.path('difficulty').enumValues;
      const cuisines = Recipe.schema.path('cuisineType').enumValues;
      res.status(400).json({error: error.message, formData: req.body });
    }
  },

  // DELETE /delete-recipe/:id-33861536
  deleteById: async (req, res) => {
    const userId = req.query.userId;
    const recipeId = req.params.id;
    const result = await Recipe.deleteOne({ recipeId });
    res.json({recipe: result});;
  },

  // POST /add-recipe-33861536
  update: async (req, res) => {
    const userId = req.body.userId;
    const user = await User.findOne({ userId });
    try {
      const updated = await Recipe.findOneAndUpdate({ recipeId: req.body.recipeId, userId: userId },{
        title: req.body.title,
        chef: req.body.chef,
        ingredients: req.body.ingredients.split(',').map(s => s.trim()),
        instructions: req.body.instructions.split(',').map(s => s.trim()),
        mealType: req.body.mealType,
        cuisineType: req.body.cuisineType,
        prepTime: convertStringToNumber(req.body.prepTime),
        difficulty: req.body.difficulty,
        servings: convertStringToNumber(req.body.servings),
        userId: userId,
        });
        if(updated){
          console.log(updated)
          res.json({recipe: updated});
        } else{
          console.log("recipe not updated")
          res.status(400).json({error: 'recipe was not updated'});
        }
        
    } catch (error) {
      console.error(error.message);
      res.status(400).json({ error: error.message, formData: req.body });
    }
  },

  // GET /recommend-recipes-33861536
  recommendRecipes: async (req, res) => {
    const userId = req.query.userId;
    try {
      //get inventory
      const inventoryItems = await InventoryItem.find({ userId });
      const userIngredients = inventoryItems.map(item =>
        item.ingredientName.toLowerCase().trim()
      );

      //Find top matches between ingredients and recipes
      const recommended = await Recipe.aggregate([
      {
        //making ingredients all lowercase in normalised ingredients
        $addFields: {
          normalisedIngredients: {
            $map: {
              input: "$ingredients",
              as: "ing",
              in: { $toLower: "$$ing" }
            }
          }
        }
      },
      //Counting the number of ingredients matched
      {
        $addFields: {
          matchCount: {
            $size: {
              $setIntersection: ["$normalisedIngredients", userIngredients]
            }
          }
        }
      },
      //Sorting by most ingredients first, ignore anything with no matches
      { $match: { matchCount: { $gt: 0 }, userId } },
      { $sort: { matchCount: -1 } },
      { $limit: 20 }
    ]);

      res.json({ recipes: recommended });
    } catch (error) {
      console.error(error.message);
      res.status(400).json({ error: 'Failed to recommend recipes' });
    }
  }
};
