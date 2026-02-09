import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherForecast } from '../../models/weather.model';
import { getWeatherInfo } from '../../utils/weather-codes';

@Component({
  selector: 'app-forecast-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './forecast-list.component.html',
  styleUrls: ['./forecast-list.component.scss'],
})
export class ForecastListComponent {
  forecast = input.required<WeatherForecast | null>();

  getWeatherInfo = getWeatherInfo;

  trackByIndex(index: number): number {
    return index;
  }

  getDayLabel(isoDate: string): string {
    const d = new Date(isoDate);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    if (isoDate === today.toISOString().slice(0, 10)) return 'Today';
    if (isoDate === tomorrow.toISOString().slice(0, 10)) return 'Tomorrow';
    return d.toLocaleDateString('en-US', { weekday: 'short' });
  }
}
