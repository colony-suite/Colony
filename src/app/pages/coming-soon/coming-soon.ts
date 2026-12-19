import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SITE } from '../../core/site.config';
import { TOOLS } from '../../core/tools';
import { Icon } from '../../components/icon/icon';
import { LogoMark } from '../../components/logo-mark/logo-mark';
import { SiteFooter } from '../../components/site-footer/site-footer';
import { SiteNav } from '../../components/site-nav/site-nav';

/** Shared "Coming soon" page for /tools and /docs; copy comes from route data. */
@Component({
  selector: 'app-coming-soon',
  imports: [RouterLink, Icon, LogoMark, SiteNav, SiteFooter],
  templateUrl: './coming-soon.html',
  styleUrl: './coming-soon.css',
})
export class ComingSoon {
  protected readonly data = inject(ActivatedRoute).snapshot.data as { eyebrow: string; copy: string; showTools?: boolean };
  protected readonly github = SITE.githubUrl;
  protected readonly tools = TOOLS;
}
