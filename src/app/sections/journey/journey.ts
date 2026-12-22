import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RevealDirective } from '../../shared/reveal.directive';
import { JOURNEY } from '../../data/projects';

@Component({
  selector: 'app-journey',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, RevealDirective],
  templateUrl: './journey.html',
  styleUrl: './journey.css',
})
export class Journey {
  private readonly order = ['experience', 'education', 'event'] as const;
  private readonly titles = { experience: 'experience', education: 'education', event: 'competitions & events' };
  protected readonly groups = this.order
    .map((kind) => ({ kind, title: this.titles[kind], entries: JOURNEY.filter((e) => e.kind === kind) }))
    .filter((g) => g.entries.length > 0);
}
