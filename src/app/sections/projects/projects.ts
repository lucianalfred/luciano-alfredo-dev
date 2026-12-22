import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { ProjectArt } from '../../shared/project-art';
import { RevealDirective } from '../../shared/reveal.directive';
import { CURSUS, PROJECTS } from '../../data/projects';

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ProjectArt, RevealDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  protected readonly featured = PROJECTS.filter((p) => !p.draft);
  protected readonly drafts = PROJECTS.filter((p) => p.draft);
  protected readonly cursus = CURSUS;
  protected readonly count = computed(() => PROJECTS.length + 1);
}
