import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  private apiUrl =
  'https://journal-app-backend-production-06ad.up.railway.app/public';

  constructor(
    private http: HttpClient
  ) {}

  register(userData: any) {

    return this.http.post(

      `${this.apiUrl}/signup`,

      userData
    );
  }

  login(loginData: any) {

    return this.http.post(

      `${this.apiUrl}/login`,

      loginData
    );
  }
}