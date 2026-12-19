import { Component } from '@angular/core';

@Component({
  selector: 'app-site-footer',
  template: `
    <footer>
      <span>Colony is a family of open-source developer tools, named after the beaver.</span>
      <span>Made with care, slowly.</span>
    </footer>
  `,
  styles: `
    footer { max-width: 1200px; margin: 0 auto; padding: 0 24px 48px; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; color: var(--muted); font-size: 14px; }
    @media (max-width: 640px) { footer { flex-direction: column; } }
  `,
})
export class SiteFooter {}
