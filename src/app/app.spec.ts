import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { App } from './app';
import { passwordChecks } from './core/password-rules';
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

describe('passwordChecks', () => {
  it('checks each rule', () => {
    expect(passwordChecks('')).toEqual([false, false, false, false, false]);
    expect(passwordChecks('Abcdef1!')).toEqual([true, true, true, true, true]);
    expect(passwordChecks('abcdefgh')).toEqual([true, true, false, false, false]);
  });
});
