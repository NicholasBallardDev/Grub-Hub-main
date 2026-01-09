export class Recipe {
  recipeId?: string;
  title: string;
  userId: string;
  chef: string;
  mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack' | '';
  cuisineType: string;
  prepTime: number;
  difficulty: 'Easy' | 'Medium' | 'Hard' | '';
  servings: number;
  ingredients: string[];
  instructions: string[];
  createdAt?: Date;
  updatedAt?: Date;
  cuisines? : string[];

  constructor() {
    this.recipeId = "";
    this.title = "";
    this.userId = JSON.parse(localStorage.getItem('user')!).userId;
    this.chef = "";
    this.mealType = "";
    this.cuisineType = "";
    this.prepTime = 0;
    this.difficulty = "";
    this.servings = 0;
    this.ingredients = [];
    this.instructions = [];
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}

export const CUISINES = [
  "Italian", 
  "Asian", 
  "Mexican", 
  "American", 
  "French", 
  "Indian", 
  "Mediterranean", 
  "Other"];

  export const MEALTYPES = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];;

  export const DIFFICULTIES = ["Easy", "Medium", "Hard"]