import { Injectable, computed, effect, signal } from '@angular/core';

export type Theme = 'light' | 'dark';
const KEY = 'colony-theme';

function initial(): Theme {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch { /* storage blocked: fall through */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<Theme>(initial());
  readonly isDark = computed(() => this.theme() === 'dark');

  constructor() {
    effect(() => { document.documentElement.className = this.theme(); });
  }

  /** Only a deliberate toggle is remembered; until then we follow the system. */
  toggle(): void {
    const next: Theme = this.isDark() ? 'light' : 'dark';
    this.theme.set(next);
    try { localStorage.setItem(KEY, next); } catch { /* ignore */ }
  }
}
