import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { switchMap, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  constructor(private http: HttpClient) {}

  getWeather(city: string) {

    const geoUrl =
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

    return this.http.get<any>(geoUrl).pipe(

      switchMap(res => {

        const lat = res.results[0].latitude;
        const lon = res.results[0].longitude;

        const weatherUrl =
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

        return this.http.get<any>(weatherUrl).pipe(
          map(data => data.current_weather)
        );

      })

    );

  }

}