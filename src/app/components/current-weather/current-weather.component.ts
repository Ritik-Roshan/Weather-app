import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherForecast, GeoLocation } from '../../models/weather.model';
import { getWeatherInfo } from '../../utils/weather-codes';

@Component({
  selector: 'app-current-weather',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './current-weather.component.html',
  styleUrls: ['./current-weather.component.scss'],
})
export class CurrentWeatherComponent {
  forecast = input.required<WeatherForecast | null>();
  location = input<GeoLocation | null>(null);

  getWeatherInfo = getWeatherInfo;
}
