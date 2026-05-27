import { Component, signal } from '@angular/core';
import { Navbar } from "./features/layout/components/navbar/navbar";
import { Hero } from "./features/layout/components/hero/hero";
import { Layout } from "./features/layout/layout";

@Component({
  selector: 'app-root',
  imports: [ Layout ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('oscar-dev-portfolio');
}
