import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CityStateService {

  private citySource = new BehaviorSubject<string>('No city selected');
  currentCity$ = this.citySource.asObservable();
  weather$: any;

  setCity(city: string) {
    this.citySource.next(city);
  }
}