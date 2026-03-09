import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Weathersearch } from './weathersearch';

describe('Weathersearch', () => {
  let component: Weathersearch;
  let fixture: ComponentFixture<Weathersearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Weathersearch],
    }).compileComponents();

    fixture = TestBed.createComponent(Weathersearch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
