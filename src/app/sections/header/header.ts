import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal, DOCUMENT } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LaMark } from '../../shared/la-mark';
import { Glyph } from '../../shared/glyph';
import { NAV, PROFILE } from '../../data/profile';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LaMark, Glyph],
  templateUrl: './header.html',
  styleUrl: './header.css',
  host: { '(document:keydown.escape)': 'close()' },
})
export class Header {
  protected readonly nav = NAV;
  protected readonly profile = PROFILE;
  protected readonly role = PROFILE.role.toLowerCase() + ' · ' + PROFILE.location.toLowerCase();
  protected readonly compact = signal(false);
  protected readonly menuOpen = signal(false);
  protected readonly active = signal<string | null>(null);

  private readonly doc = inject(DOCUMENT);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const onScroll = () => this.compact.set(window.scrollY > 260);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));

      // Highlight the section currently in view.
      const ids = NAV.map((n) => n.id).concat('journey', 'interests');
      const map: Record<string, string> = { journey: 'about', interests: 'about' };
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) this.active.set(map[e.target.id] ?? e.target.id);
          }
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      ids.forEach((id) => {
        const el = this.doc.getElementById(id);
        if (el) io.observe(el);
      });
      destroyRef.onDestroy(() => io.disconnect());
    });
  }

  protected toggle(): void {
    this.menuOpen.update((v) => !v);
    this.doc.body.style.overflow = this.menuOpen() ? 'hidden' : '';
  }

  protected close(): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    this.doc.body.style.overflow = '';
  }

  protected glyphFor(id: string) {
    return ({ about: 'terminal', projects: 'server', writing: 'notebook', contact: 'dial' } as const)[
      id as 'about' | 'projects' | 'writing' | 'contact'
    ];
  }
}
