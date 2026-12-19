import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PASSWORD_RULES, passwordChecks } from '../../core/password-rules';
import { ThemeService } from '../../core/theme.service';
import { Icon } from '../../components/icon/icon';
import { LogoMark } from '../../components/logo-mark/logo-mark';

/** Log in and Sign up share one Pond scene; the route (`data.mode`) picks the form. */
@Component({
  selector: 'app-auth',
  imports: [RouterLink, Icon, LogoMark],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {
  protected readonly theme = inject(ThemeService);
  private readonly router = inject(Router);

  protected readonly isLogin = inject(ActivatedRoute).snapshot.data['mode'] === 'login';
  protected readonly showPw = signal(false);
  protected readonly pw = signal('');
  protected readonly rules = PASSWORD_RULES;
  protected readonly checks = computed(() => passwordChecks(this.pw()));
  /** The checklist only appears while the user is typing a password. */
  protected readonly showRules = computed(() => this.pw().length > 0);
  protected readonly wave1 = 'M0,800 q20,-10 40,0' + ' t40,0'.repeat(35);
  protected readonly wave2 = 'M60,850 q20,-10 40,0' + ' t40,0'.repeat(35);

  protected go(mode: 'login' | 'signup'): void { void this.router.navigateByUrl('/' + mode); }
  /** No backend yet: the shared Colony account will handle this. */
  protected submit(e: Event): void { e.preventDefault(); }
}
