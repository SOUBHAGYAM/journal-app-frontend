import { Component } from '@angular/core';

import { Navbar } from '../../components/navbar/navbar';

import {

  RouterLink,

  Router

} from '@angular/router';

@Component({

  selector: 'app-home',

  standalone: true,

  imports: [

    Navbar,

    RouterLink

  ],

  templateUrl: './home.html',

  styleUrls: ['./home.css']
})

export class Home {

  constructor(
    private router: Router
  ) {}

  startWriting() {

    const token =
      localStorage.getItem('token');

    if (token) {

      this.router.navigate([
        '/dashboard'
      ]);

    } else {

      this.router.navigate([
        '/login'
      ]);
    }
  }
}