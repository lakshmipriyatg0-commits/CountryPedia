import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

interface Country {
  name: { common: string; official: string; };
  flags: { png: string; svg: string; alt: string; };
  capital: string[];
  region: string;
  subregion: string;
  population: number;
  area: number;
  languages: Record<string, string>;
  currencies: Record<string, { name: string; symbol: string; }>;
  timezones: string[];
  continents: string[];
  cca2: string;
  independent: boolean;
}

@Component({
  selector: 'app-countrypedia',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
  templateUrl: './countrypedia.html',
  styleUrls: ['./countrypedia.css']
})
export class Countrypedia implements OnInit {
  countries: Country[] = [];
  filtered: Country[] = [];
  selected: Country | null = null;
  loading = false;
  error: string | null = null;
  searchQuery = '';
  activeRegion = 'all';

  regions = [
    { key: 'all', label: 'All' },
    { key: 'Africa', label: 'Africa' },
    { key: 'Americas', label: 'Americas' },
    { key: 'Asia', label: 'Asia' },
    { key: 'Europe', label: 'Europe' },
    { key: 'Oceania', label: 'Oceania' }
  ];

  private readonly baseUrl = 'https://restcountries.com/v3.1';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchAll();
  }

  fetchAll(): void {
    this.loading = true;
    this.error = null;

    this.http.get<Country[]>(
      `${this.baseUrl}/all?fields=name,flags,capital,region,subregion,population,area,languages,currencies,timezones,continents,cca2,independent`
    ).pipe(
      catchError(() => {
        this.error = 'Failed to load countries. Please try again.';
        this.loading = false;
        return of([]);
      })
    ).subscribe(data => {
      this.countries = data.sort((a, b) => a.name.common.localeCompare(b.name.common));
      this.filtered = [...this.countries];
      this.loading = false;
    });
  }

  filterCountries(): void {
    let result = [...this.countries];
    if (this.activeRegion !== 'all') {
      result = result.filter(c => c.region === this.activeRegion);
    }
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(c => c.name.common.toLowerCase().includes(q) || c.name.official.toLowerCase().includes(q));
    }
    this.filtered = result;
  }

  setRegion(region: string): void {
    this.activeRegion = region;
    this.filterCountries();
  }

  openCountry(country: Country): void {
    this.selected = country;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  closeCountry(): void {
    this.selected = null;
  }

  getLanguages(langs: Record<string, string>): string {
    return langs ? Object.values(langs).join(', ') : 'N/A';
  }

  getCurrencies(curr: Record<string, { name: string; symbol: string; }>): string {
    return curr ? Object.values(curr).map(c => `${c.name} (${c.symbol})`).join(', ') : 'N/A';
  }

  formatPopulation(pop: number): string {
    return pop.toLocaleString();
  }

  formatArea(area: number): string {
    return area ? area.toLocaleString() + ' km²' : 'N/A';
  }
}