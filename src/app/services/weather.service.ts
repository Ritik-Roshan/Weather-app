import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of, switchMap, tap } from 'rxjs';
import { GeoLocation, WeatherForecast, WeatherState } from '../models/weather.model';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private state = signal<WeatherState>({
    location: null,
    forecast: null,
    loading: false,
    error: null,
  });

  readonly location = computed(() => this.state().location);
  readonly forecast = computed(() => this.state().forecast);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);

  constructor(private http: HttpClient) {}

  searchLocations(query: string): Observable<GeoLocation[]> {
    if (!query || query.length < 2) return of([]);
    const params = { name: query.trim(), count: '8', format: 'json' };
    return this.http
      .get<{ results?: GeoLocation[] }>(GEOCODING_URL, { params: params as any })
      .pipe(
        map((res) => res.results ?? []),
        catchError(() => of([]))
      );
  }

  loadWeatherByCoords(lat: number, lon: number): Observable<WeatherForecast | null> {
    const params = {
      latitude: lat.toString(),
      longitude: lon.toString(),
      current: 'temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m,pressure_msl',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min',
      timezone: 'auto',
    };
    return this.http.get<WeatherForecast>(FORECAST_URL, { params: params as any }).pipe(
      catchError(() => of(null))
    );
  }

  selectLocation(loc: GeoLocation): void {
    this.state.update((s) => ({ ...s, location: loc, error: null, loading: true }));
    this.loadWeatherByCoords(loc.latitude, loc.longitude).pipe(
      tap((forecast) => {
        this.state.update((s) => ({
          ...s,
          forecast,
          loading: false,
          error: forecast ? null : 'Failed to load weather',
        }));
      })
    ).subscribe();
  }

  searchAndSelectFirst(query: string): Observable<boolean> {
    return this.searchLocations(query).pipe(
      switchMap((locations) => {
        if (locations.length > 0) {
          this.selectLocation(locations[0]);
          return of(true);
        }
        this.state.update((s) => ({ ...s, error: 'Location not found', loading: false }));
        return of(false);
      })
    );
  }

  setLoading(loading: boolean): void {
    this.state.update((s) => ({ ...s, loading }));
  }

  clearError(): void {
    this.state.update((s) => ({ ...s, error: null }));
  }

  clearLocation(): void {
    this.state.set({
      location: null,
      forecast: null,
      loading: false,
      error: null,
    });
  }
}
