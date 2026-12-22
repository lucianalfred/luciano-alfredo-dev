import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ProjectArt as ArtKey } from '../data/projects';

/**
 * Schematic plate for a project: an illustrative line drawing, not a screenshot.
 * Moving parts (dashed "flow" lines) animate while the project is hovered.
 */
@Component({
  selector: 'app-project-art',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'img', '[attr.aria-label]': '"Schematic illustration — " + name()' },
  template: `
    <svg viewBox="0 0 640 400" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="square">
      <defs>
        <pattern [attr.id]="'dots-' + art()" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" fill="var(--line-strong)" stroke="none" />
        </pattern>
      </defs>
      <rect width="640" height="400" [attr.fill]="'url(#dots-' + art() + ')'" stroke="none" />

      @switch (art()) {
        @case ('lab') {
          <path class="flow" d="M60 200H580" stroke="var(--accent)" />
          @for (x of [90, 250, 410]; track x; let i = $index) {
            <rect [attr.x]="x" y="70" width="120" height="70" fill="var(--surface)" />
            <path [attr.d]="'M' + (x + 60) + ' 140V200'" />
            <text [attr.x]="x + 12" y="94" class="t">service {{ i + 1 }}</text>
            <path [attr.d]="'M' + (x + 12) + ' 112h' + (40 + i * 18)" />
          }
          @for (x of [170, 330]; track x; let i = $index) {
            <rect [attr.x]="x" y="260" width="120" height="70" fill="var(--surface)" />
            <path [attr.d]="'M' + (x + 60) + ' 200V260'" />
            <text [attr.x]="x + 12" y="284" class="t">consumer {{ i + 1 }}</text>
          }
          <text x="60" y="190" class="t">message bus</text>
        }
        @case ('point') {
          @for (r of rows; track r) {
            @for (c of cols; track c) {
              <circle [attr.cx]="80 + c * 40" [attr.cy]="70 + r * 40" r="2" fill="var(--ink-2)" stroke="none" />
            }
          }
          <path class="flow" d="M160 270V190H320V110H440" stroke="var(--accent)" />
          <circle cx="160" cy="270" r="7" fill="var(--surface)" />
          <path d="M440 86c-13 0-22 9-22 21 0 16 22 37 22 37s22-21 22-37c0-12-9-21-22-21z" fill="var(--surface)" />
          <circle cx="440" cy="107" r="6" />
        }
        @case ('flow') {
          @for (k of [0, 1, 2, 3]; track k) {
            <path [class.flow]="k === 1" [attr.stroke]="k === 1 ? 'var(--accent)' : null"
              [attr.d]="'M40 ' + (150 + k * 34) + ' C 150 ' + (80 + k * 34) + ', 230 ' + (240 + k * 34) + ', 330 ' + (170 + k * 34) + ' S 520 ' + (90 + k * 34) + ', 600 ' + (160 + k * 34)" />
          }
          <path d="M40 340H600M40 334v12M600 334v12" />
          <text x="40" y="370" class="t">t</text>
        }
        @case ('ai') {
          @for (layer of layers; track $index; let li = $index) {
            @for (n of layer; track $index; let ni = $index) {
              @if (li < layers.length - 1) {
                @for (m of layers[li + 1]; track $index) {
                  <path [attr.d]="'M' + (120 + li * 200) + ' ' + n + 'L' + (320 + li * 200) + ' ' + m" stroke="var(--line-strong)" />
                }
              }
            }
          }
          @for (layer of layers; track $index; let li = $index) {
            @for (n of layer; track $index; let ni = $index) {
              <circle [attr.cx]="120 + li * 200" [attr.cy]="n" r="10" fill="var(--surface)"
                [attr.stroke]="li === 1 && ni === 1 ? 'var(--accent)' : 'currentColor'" />
            }
          }
          <path class="flow" d="M120 140L320 170L520 200" stroke="var(--accent)" />
        }
      }
    </svg>
  `,
  styles: `
    :host { display: block; color: var(--ink); background: var(--paper-2); }
    svg { width: 100%; height: auto; }
    .t { font: 400 11px var(--font-mono); letter-spacing: .06em; fill: var(--mute); stroke: none; text-transform: uppercase; }
    .flow { stroke-dasharray: 6 6; }
    :host-context(.project:hover) .flow, :host-context(.project:focus-within) .flow { animation: flow 0.9s linear infinite; }
    .rev { animation-direction: reverse !important; }
    @keyframes flow { to { stroke-dashoffset: -24; } }
  `,
})
export class ProjectArt {
  readonly art = input.required<ArtKey>();
  readonly name = input('');
  protected readonly rows = [0, 1, 2, 3, 4, 5, 6];
  protected readonly cols = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  protected readonly layers = [
    [80, 140, 200, 260, 320],
    [110, 170, 230, 290],
    [140, 200, 260],
  ];
}
