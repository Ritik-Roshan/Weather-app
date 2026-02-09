import { Component, inject, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService } from '../../services/weather.service';
import { GeoLocation } from '../../models/weather.model';
import { SearchBarComponent } from '../../components/search-bar/search-bar.component';
import { CurrentWeatherComponent } from '../../components/current-weather/current-weather.component';
import { ForecastListComponent } from '../../components/forecast-list/forecast-list.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    SearchBarComponent,
    CurrentWeatherComponent,
    ForecastListComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
  private weather = inject(WeatherService);

  location = this.weather.location;
  forecast = this.weather.forecast;
  loading = this.weather.loading;
  error = this.weather.error;

  constructor() {
    effect(() => {
      const err = this.weather.error();
      if (err) {
        setTimeout(() => this.weather.clearError(), 5000);
      }
    });
  }

  onLocationSelected(loc: GeoLocation): void {
    this.weather.selectLocation(loc);
  }

  onSearchSubmit(query: string): void {
    if (query?.trim()) this.weather.searchAndSelectFirst(query).subscribe();
  }

  clearError(): void {
    this.weather.clearError();
  }
}
