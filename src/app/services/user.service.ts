import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

const API_URL = "http://localhost:8081/api";
const httpOptions = {
  headers: new HttpHeaders({"Content-Type" : "application/json"})
}

@Injectable({
  providedIn: 'root'
})

/**
 * Deals with CRUD Operations for users
 */
export class UserService {
  constructor(private http: HttpClient){}

  login(user: any){
    return this.http.post(API_URL + "/login-33861536", user, httpOptions)
  }

  register(user: any){
    return this.http.post(API_URL + "/register-33861536", user, httpOptions)
  }

  dashboard(){
    return this.http.get(API_URL + "/dashboard-33861536", httpOptions)
  }
}
