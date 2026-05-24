import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

import { CommonModule } from '@angular/common';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],

  templateUrl: './login.html',

  styleUrls: ['./login.css']
})

export class Login {

  username = '';

  password = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  onLogin() {

    const loginData = {

      username: this.username,

      password: this.password
    };

    this.authService.login(loginData)
      .subscribe({

        next: (response: any) => {

          console.log("JWT TOKEN => ", response);
          localStorage.setItem(
            'token',
            response.token.trim()
          );

          alert('Login Successful');

          this.router.navigate(['/dashboard']);
        },

        error: (error) => {

          console.log(error);

          alert('Invalid Credentials');
        }
      });
  }
}

