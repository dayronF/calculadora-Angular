import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CounterButton } from "./components/counter-button/counter-button";
import { Calculator } from "./componentes/calculator/calculator";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Calculator],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular');
}
