import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type GlyphName = 'server' | 'database' | 'graph' | 'device' | 'neural' | 'tools' | 'terminal' | 'notebook' | 'dial';

/** Line drawings in the spirit of technical diagrams: 1px strokes, no fills. */
@Component({
  selector: 'app-glyph',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <svg [attr.viewBox]="name() === 'dial' ? '0 0 64 64' : '0 0 64 64'" fill="none" stroke="currentColor" stroke-width="1.25" vector-effect="non-scaling-stroke">
      @switch (name()) {
        @case ('server') {
          <rect x="10" y="6" width="44" height="52" />
          <path d="M10 20h44M10 34h44M10 48h44" />
          <circle cx="17" cy="13" r="1.6" /><circle cx="17" cy="27" r="1.6" /><circle cx="17" cy="41" r="1.6" />
          <path d="M36 13h12M36 27h12M36 41h12" />
        }
        @case ('database') {
          <ellipse cx="32" cy="12" rx="20" ry="6" />
          <path d="M12 12v40c0 3.3 9 6 20 6s20-2.7 20-6V12" />
          <path d="M12 25c0 3.3 9 6 20 6s20-2.7 20-6M12 38c0 3.3 9 6 20 6s20-2.7 20-6" />
        }
        @case ('graph') {
          <circle cx="12" cy="32" r="5" /><circle cx="32" cy="12" r="5" /><circle cx="32" cy="52" r="5" /><circle cx="52" cy="32" r="5" />
          <path d="M16 29l12-13M16 35l12 13M36 16l12 13M36 48l12-13M17 32h30" />
        }
        @case ('device') {
          <rect x="18" y="4" width="28" height="56" rx="4" />
          <path d="M18 12h28M18 50h28" /><circle cx="32" cy="55" r="1.6" />
        }
        @case ('neural') {
          <circle cx="10" cy="16" r="3" /><circle cx="10" cy="32" r="3" /><circle cx="10" cy="48" r="3" />
          <circle cx="32" cy="22" r="3" /><circle cx="32" cy="42" r="3" />
          <circle cx="54" cy="32" r="3" />
          <path d="M13 16l16 6M13 16l16 26M13 32l16-10M13 32l16 10M13 48l16-26M13 48l16-6M35 22l16 10M35 42l16-10" />
        }
        @case ('tools') {
          <rect x="6" y="10" width="52" height="40" />
          <path d="M6 18h52" /><path d="M14 28l6 5-6 5M24 38h12" />
          <circle cx="11" cy="14" r="1.2" /><circle cx="16" cy="14" r="1.2" />
        }
        @case ('terminal') {
          <rect x="4" y="8" width="56" height="48" />
          <path d="M4 16h56M12 26l8 6-8 6M24 40h14" />
        }
        @case ('notebook') {
          <rect x="12" y="4" width="40" height="56" />
          <path d="M20 4v56M26 16h20M26 24h20M26 32h12" />
        }
        @case ('dial') {
          <circle cx="32" cy="32" r="28" /><circle cx="32" cy="32" r="4" />
          @for (a of dial; track a) {
            <circle [attr.cx]="32 + 18 * cos(a)" [attr.cy]="32 + 18 * sin(a)" r="5" />
          }
        }
      }
    </svg>
  `,
  styles: `:host { display: block; } svg { width: 100%; height: 100%; overflow: visible; }`,
})
export class Glyph {
  readonly name = input.required<GlyphName>();
  protected readonly dial = [-200, -165, -130, -95, -60, -25, 10, 45, 80].map((d) => (d * Math.PI) / 180);
  protected cos = Math.cos;
  protected sin = Math.sin;
}
