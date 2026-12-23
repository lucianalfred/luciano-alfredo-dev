import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { CURSUS } from '../../data/projects';

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  protected readonly cursus = CURSUS;
  protected tileId(name: string): string {
    return 'project-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }
}
