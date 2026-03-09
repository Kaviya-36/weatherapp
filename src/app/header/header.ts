import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CityStateService } from '../service/citystate.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class HeaderComponent implements OnInit {

  cityName = '';

  constructor(private cityService: CityStateService) {}

  ngOnInit() {

    this.cityService.city$.subscribe(city => {
      this.cityName = city;
    });

  }

}