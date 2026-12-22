import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RevealDirective } from '../../shared/reveal.directive';
import { Glyph } from '../../shared/glyph';
import { NOTES, WRITING_TOPICS } from '../../data/expertise';

@Component({
  selector: 'app-writing',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, RevealDirective, Glyph],
  templateUrl: './writing.html',
  styleUrl: './writing.css',
})
export class Writing {
  protected readonly notes = NOTES;
  protected readonly topics = WRITING_TOPICS.map((t) => ({ name: t, count: NOTES.filter((n) => n.topic === t).length }));
}
