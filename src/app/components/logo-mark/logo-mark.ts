import { Component, input } from '@angular/core';

/** The lodge-lines mark. Colours come from theme tokens so it follows light/dark. */
@Component({
  selector: 'app-logo-mark',
  template: `
    <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 200 200" aria-hidden="true">
      <rect class="lt" width="200" height="200" rx="44" [style.fill]="tile()"/>
      <rect class="lc" x="76" y="48" width="48" height="18" rx="9"/>
      <rect class="lb" x="54" y="75" width="92" height="18" rx="9"/>
      <rect class="lb" x="36" y="102" width="128" height="18" rx="9"/>
      <rect class="lb" x="22" y="129" width="156" height="18" rx="9"/>
      <path class="lw" d="M30,162 q10,-6 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0" fill="none" stroke-width="5" stroke-linecap="round"/>
    </svg>
  `,
  styles: ':host { display: inline-flex; }',
})
export class LogoMark {
  readonly size = input(38);
  /** Tile fill override, e.g. a sunk colour on the coming-soon cards. */
  readonly tile = input<string | null>(null);
}
