import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { Router, RouterLink, RouterModule } from '@angular/router';

import { CommonModule } from '@angular/common';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
  CommonModule,
  FormsModule,
  RouterLink
],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class Signup {

  username = '';

  email = '';

  password = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  onRegister() {

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (this.username.length < 6) {

    alert('Username must be at least 6 characters');

    return;
  }

  if (!emailRegex.test(this.email)) {

    alert('Enter valid email');

    return;
  }

  if (this.password.length < 6) {

    alert('Password must be at least 6 characters');

    return;
  }

  const userData = {

    username: this.username,

    email: this.email,

    password: this.password
  };

  this.authService.register(userData)
    .subscribe({

      next: () => {

        alert('Sign Up Successful');

        this.router.navigate(['/login']);
      },

      error: (error) => {

        console.log(error);

        alert('Sign Up Failed');
      }
    });
}
}