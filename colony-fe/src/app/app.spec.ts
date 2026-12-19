import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { App } from './app';
import { routes } from './app.routes';
import { ThemeService } from './core/theme.service';

describe('App', () => {
  it('creates the app and applies a theme class to <html>', () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
    expect(['light', 'dark']).toContain(document.documentElement.className);
  });
});

describe('ThemeService', () => {
  it('remembers the toggled theme', () => {
    localStorage.clear();
    const t = TestBed.inject(ThemeService);
    const before = t.theme();
    t.toggle();
    expect(t.theme()).not.toBe(before);
    expect(localStorage.getItem('colony-theme')).toBe(t.theme());
  });
});
