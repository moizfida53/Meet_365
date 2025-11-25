import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Dashboard } from "./dashboard/dashboard";
import { LoginComponent } from "../login/login";
import { Navbar } from "../navbar/navbar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
    constructor(public router: Router) {}

  showNavbar() {
    return this.router.url !== '/';
  }
}
