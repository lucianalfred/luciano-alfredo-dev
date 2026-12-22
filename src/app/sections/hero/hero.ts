import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LaMark } from '../../shared/la-mark';
import { PROFILE } from '../../data/profile';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, RouterLink, LaMark],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly profile = PROFILE;
  /** Statement split into words for the staggered entrance. */
  protected readonly words = PROFILE.statement.replace(/\.$/, '').toLowerCase().split(' ');
  protected readonly lc = {
    name: PROFILE.name.toLowerCase(),
    role: PROFILE.role.toLowerCase(),
    role2: PROFILE.roleSecondary.toLowerCase(),
    location: PROFILE.location.toLowerCase(),
  };
  protected readonly knobs = ['java', 'spring', '.net', 'sql', 'kafka'];
  protected readonly time = signal('--:--');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: PROFILE.timezone });
      const tick = () => this.time.set(fmt.format(new Date()));
      tick();
      const id = setInterval(tick, 15_000);
      destroyRef.onDestroy(() => clearInterval(id));
    });
  }
}
