import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CityStateService } from '../service/citystate.service';

@Component({
  selector: 'app-weatherdisplay',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weatherdisplay.html',
  styleUrls: ['./weatherdisplay.css']
})
export class Weatherdisplay {
  
  weatherData: any;   
  constructor(private cityService: CityStateService) {}
  ngOnInit(): void {

    this.cityService.weather$
      .subscribe((data: any) => {
        this.weatherData = data;
      });
  }
}