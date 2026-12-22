import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, RevealDirective],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  protected readonly focus = [
    'Backend Engineering',
    'Software Architecture',
    'Distributed Systems',
    'Database Engineering',
    'Cloud Computing',
    'Artificial Intelligence',
  ];
}
