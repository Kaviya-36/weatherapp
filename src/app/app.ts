import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header';
import { Weathersearch } from './weathersearch/weathersearch';
import { Weatherdisplay } from './weatherdisplay/weatherdisplay';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,HeaderComponent,Weathersearch,Weatherdisplay],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('weather-app');
}
