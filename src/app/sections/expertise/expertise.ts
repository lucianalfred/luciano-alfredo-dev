import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Glyph } from '../../shared/glyph';
import { RevealDirective } from '../../shared/reveal.directive';
import { EXPERTISE, PRIMARY_STACK } from '../../data/expertise';

@Component({
  selector: 'app-expertise',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Glyph, RevealDirective],
  templateUrl: './expertise.html',
  styleUrl: './expertise.css',
})
export class Expertise {
  protected readonly groups = EXPERTISE;
  protected readonly stack = PRIMARY_STACK;
}
