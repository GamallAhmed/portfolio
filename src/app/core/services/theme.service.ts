import { Injectable, signal, effect } from '@angular/core';

type Theme = 'dark' | 'light';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  /** true = dark mode. A signal, so the UI updates automatically (zoneless friendly). */
  readonly isDarkMode = signal<boolean>(this.readSavedTheme() !== 'light');

  constructor() {
    effect(() => this.applyTheme(this.isDarkMode() ? 'dark' : 'light'));
  }

  toggleTheme() {
    this.isDarkMode.update(v => !v);
  }

  private readSavedTheme(): Theme | null {
    try {
      return localStorage.getItem('theme') as Theme | null;
    } catch {
      return null;
    }
  }

  private applyTheme(theme: Theme) {
    const body = document.body;
    body.classList.toggle('dark', theme === 'dark');
    body.classList.toggle('light', theme === 'light');
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0b0912' : '#faf8fd');
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* storage unavailable — ignore */
    }
  }
}
