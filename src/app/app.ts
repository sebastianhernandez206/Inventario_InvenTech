import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Navbar } from './pages/navbar/navbar';
import { Header } from './pages/header/header';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Header, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'app-Inventario';

  constructor(private router: Router) { }

  get isHome(): boolean {
    return this.router.url === '/home' || this.router.url === '/';
  }
}
