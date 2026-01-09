import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { InventoryItem } from '../models/inventory';

const API_URL = "http://localhost:8081/api";
const httpOptions = {
  headers: new HttpHeaders({"Content-Type" : "application/json"})
}

@Injectable({
  providedIn: 'root'
})


/**
 * Deals with CRUD Operations for inventory
 */
export class InventoryService {
  constructor(private http: HttpClient){}

  getInventory(){
    return this.http.get(API_URL + "/inventory-33861536", httpOptions)
  }

  addInventory(item: InventoryItem){
    return this.http.put(API_URL + "/inventory-33861536", item, httpOptions)
  }
  
  deleteInventory(id: string) {
    return this.http.delete(`${API_URL}/inventory/${id}-33861536`, httpOptions);
  }

  editInventory(item: InventoryItem) {
    return this.http.post(`${API_URL}/inventory-33861536`, item, httpOptions);
  }

}
