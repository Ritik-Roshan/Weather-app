import { Component, output, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../../services/weather.service';
import { GeoLocation } from '../../models/weather.model';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss'],
})
export class SearchBarComponent {
  private weather = inject(WeatherService);
  private search$ = new Subject<string>();

  query = signal('');
  suggestions = signal<GeoLocation[]>([]);
  open = signal(false);
  loading = signal(false);

  locationSelected = output<GeoLocation>();

  constructor() {
    this.search$
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((q) => this.onSearch(q));
  }

  onInput(value: string): void {
    this.query.set(value);
    this.search$.next(value);
  }

  private onSearch(q: string): void {
    if (!q.trim()) {
      this.suggestions.set([]);
      this.open.set(false);
      return;
    }
    this.loading.set(true);
    this.weather.searchLocations(q).subscribe((locations) => {
      this.suggestions.set(locations);
      this.open.set(locations.length > 0);
      this.loading.set(false);
    });
  }

  select(loc: GeoLocation): void {
    this.query.set(`${loc.name}, ${loc.country}`);
    this.open.set(false);
    this.suggestions.set([]);
    this.locationSelected.emit(loc);
  }

  close(): void {
    this.open.set(false);
  }
}
