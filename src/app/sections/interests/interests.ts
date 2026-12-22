import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { INTERESTS } from '../../data/expertise';

@Component({
  selector: 'app-interests',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  templateUrl: './interests.html',
  styleUrl: './interests.css',
})
export class Interests {
  protected readonly items = INTERESTS;
}
