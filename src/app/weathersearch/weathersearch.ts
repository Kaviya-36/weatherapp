import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../service/weather.service';
import { CityStateService } from '../service/citystate.service';

@Component({
  selector: 'app-weathersearch',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './weathersearch.html',
  styleUrls: ['./weathersearch.css']
})
export class Weathersearch {

  cityName = '';

  constructor(
    private weatherService: WeatherService,
    private cityService: CityStateService
  ) {}

  searchCity() {

    if (!this.cityName) return;

    this.cityService.setCity(this.cityName);

    this.weatherService.getWeather(this.cityName)
    .subscribe(data => {

      const weatherData = {
        city: this.cityName,
        temperature: data.temperature,
        windspeed: data.windspeed,
        weathercode: data.weathercode
      };
      this.cityService.setWeather(weatherData);
    });
  }
}
