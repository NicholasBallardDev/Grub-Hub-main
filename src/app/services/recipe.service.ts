import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Recipe } from '../models/recipe';

const API_URL = "http://localhost:8081/api";
const httpOptions = {
  headers: new HttpHeaders({"Content-Type" : "application/json"})
}

@Injectable({
  providedIn: 'root'
})

/**
 * Deals with CRUD Operations for recipe
 */
export class RecipeService {
  constructor(private http: HttpClient){}

  getRecipes(){
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = user.userId;
    const params = new HttpParams().set('userId', userId);
    return this.http.get(API_URL + "/recipe-33861536", { params })
  }

  getRecommendations(){
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = user.userId;
    const params = new HttpParams().set('userId', userId);
    return this.http.get(API_URL + "/recommend-recipe-33861536", { params })
  }

  addRecipe(recipe: Recipe){
    return this.http.put(API_URL + "/recipe-33861536", recipe, httpOptions)
  }
  
  deleteRecipe(id: string) {
    console.log(`${API_URL}/recipe/${id}-33861536`);
    return this.http.delete(`${API_URL}/recipe/${id}-33861536`, httpOptions);
  }

  editRecipe(recipe: Recipe) {
    return this.http.post(`${API_URL}/recipe-33861536`, recipe, httpOptions);
  }

}
