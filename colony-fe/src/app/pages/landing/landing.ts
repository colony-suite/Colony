import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../core/site.config';
import { TOOLS } from '../../core/tools';
import { Icon } from '../../components/icon/icon';
import { SiteFooter } from '../../components/site-footer/site-footer';
import { SiteNav } from '../../components/site-nav/site-nav';

type Os = 'Linux' | 'Windows';

const INSTALL: Record<Os, { cmd: string; path: string; target: string; shell: string }> = {
  Linux: { cmd: `curl -fsSL ${SITE.installUrl} | sh`, path: '~/.colony/bin', target: 'Linux (x86_64)', shell: 'bash' },
  Windows: { cmd: `irm ${SITE.installUrl} | iex`, path: '%USERPROFILE%\\.colony\\bin', target: 'Windows (x64)', shell: 'PowerShell' },
};

const ROAD: [string, string][] = [
  ['Cache', 'Productivity, built first so it can organise the rest.'],
  ['Kit', 'Git and gh. Every later tool is versioned with it.'],
  ['Pond', 'The database behind Lodge and the Hubs.'],
  ['Colony', 'The installer and this home page.'],
  ['Lodge', 'Hosting, with BeaverBuild for builds.'],
  ['Hubs and Desks', 'Kit Hub, Pond Hub, Pond Desk and the rest.'],
  ['After that', 'Canal, Chisel, Dam, Castor and Timber.'],
];

@Component({
  selector: 'app-landing',
  imports: [RouterLink, Icon, SiteNav, SiteFooter],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {
  protected readonly github = SITE.githubUrl;
  protected readonly tools = TOOLS;
  protected readonly oses: Os[] = ['Linux', 'Windows'];
  protected readonly road = ROAD.map(([name, what], i) => ({ n: i + 1, name, what, delay: `${(i * 0.08).toFixed(2)}s` }));
  // 40 wave segments cover the 1200px scene
  protected readonly wave = 'M0,312 q15,-8 30,0' + ' t30,0'.repeat(39);

  protected readonly pick = signal('Kit');
  protected readonly sel = computed(() => TOOLS.find(t => t.name === this.pick()) ?? TOOLS[1]);
  protected readonly os = signal<Os>('Linux');
  protected readonly install = computed(() => INSTALL[this.os()]);
  protected readonly copied = signal(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly scene = viewChild.required<ElementRef<HTMLElement>>('scene');

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Play each .fx block once, the first time it scrolls into view.
      const io = new IntersectionObserver(entries => {
        for (const e of entries) {
          if (e.isIntersecting) { e.target.classList.add('play'); io.unobserve(e.target); }
        }
      }, { rootMargin: '0px 0px -15% 0px' });
      this.host.nativeElement.querySelectorAll('.fx').forEach(el => io.observe(el));
      destroy.onDestroy(() => io.disconnect());
      if (reduced) return;

      // Parallax: --p goes 1 -> 0 as the hero scrolls away.
      let raf = 0;
      const update = () => {
        raf = 0;
        const el = this.scene().nativeElement;
        const r = el.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, 1 - Math.max(0, -r.top) / (r.height || 1)));
        el.style.setProperty('--p', p.toFixed(3));
      };
      const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onScroll);
      update();
      destroy.onDestroy(() => {
        removeEventListener('scroll', onScroll);
        removeEventListener('resize', onScroll);
        cancelAnimationFrame(raf);
      });
    });
  }

  protected async copy(): Promise<void> {
    try { await navigator.clipboard.writeText(this.install().cmd); } catch { /* clipboard blocked */ }
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1800);
  }
}
