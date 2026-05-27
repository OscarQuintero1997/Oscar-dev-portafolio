import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Hero } from "./components/hero/hero";
import { Navbar } from "./components/navbar/navbar";

@Component({
  selector: 'app-layout',
  imports: [Hero, Navbar],
  templateUrl: './layout.html',
  styleUrls: ['./layout.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Layout {}
