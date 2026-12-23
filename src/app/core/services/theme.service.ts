import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly isLight = signal(false);

  constructor() {
    if (typeof localStorage !== 'undefined') {
      this.isLight.set(localStorage.getItem('sham-theme') === 'light');
      this.apply();
    }
  }

  toggle(): void {
    this.isLight.update(value => !value);
    if (typeof localStorage !== 'undefined') localStorage.setItem('sham-theme', this.isLight() ? 'light' : 'dark');
    this.apply();
  }

  private apply(): void {
    if (typeof document !== 'undefined') document.documentElement.dataset['theme'] = this.isLight() ? 'light' : 'dark';
  }
}
