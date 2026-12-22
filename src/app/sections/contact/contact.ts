import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { PROFILE } from '../../data/profile';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  protected readonly profile = PROFILE;
  protected readonly links = PROFILE.links;
  /** Primary action: e-mail first, LinkedIn as fallback. */
  protected readonly action = computed(() =>
    this.links.email
      ? { href: `mailto:${this.links.email}`, external: false }
      : this.links.linkedin
        ? { href: this.links.linkedin, external: true }
        : null,
  );
}
