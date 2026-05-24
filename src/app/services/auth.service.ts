import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  register(userData: any) {
    return this.http.post(
      `${this.apiUrl}/public/signup`,
      userData
    );
  }

  login(loginData: any) {
    return this.http.post(
      `${this.apiUrl}/public/login`,
      loginData
    );
  }
}