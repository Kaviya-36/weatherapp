import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CityStateService {

  private citySubject = new BehaviorSubject<string>('');
  city$ = this.citySubject.asObservable();

  private weatherSubject = new BehaviorSubject<any>(null);
  weather$ = this.weatherSubject.asObservable();

  setCity(city: string) {
    this.citySubject.next(city);
  }

  setWeather(data: any) {
    this.weatherSubject.next(data);
  }

}