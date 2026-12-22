import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * LA monogram — one continuous stroke: the L descends, runs along the baseline
 * and rises into the A. The crossbar carries the accent colour.
 */
@Component({
  selector: 'app-la-mark',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.width.px]': 'size()', '[style.height.px]': 'size()', class: 'la-mark' },
  template: `
    <svg viewBox="0 0 48 48" [attr.width]="size()" [attr.height]="size()" role="img" [attr.aria-label]="label()">
      <g [attr.clip-path]="'url(#' + clipId + ')'" fill="none" stroke-width="4">
        <path class="bar" d="M25.5 29.5H36.5" [attr.stroke]="mono() ? 'currentColor' : 'var(--accent)'" />
        <path class="stroke" d="M10 6V38H22L31 12.5L40.6 41" stroke="currentColor" stroke-miterlimit="4" pathLength="1" />
      </g>
      <defs>
        <clipPath [attr.id]="clipId"><rect width="48" height="40" /></clipPath>
      </defs>
    </svg>
  `,
  styles: `
    :host { display: inline-block; flex: none; }
    svg { overflow: visible; }
    :host(.draw) .stroke { stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw 1.4s var(--ease) 0.15s forwards; }
    :host(.draw) .bar { opacity: 0; animation: fade 0.4s ease 1.2s forwards; }
    @keyframes draw { to { stroke-dashoffset: 0; } }
    @keyframes fade { to { opacity: 1; } }
  `,
})
export class LaMark {
  private static seq = 0;
  readonly size = input(32);
  readonly mono = input(false);
  readonly label = input('LA — Luciano Alfredo');
  protected readonly clipId = `la-clip-${LaMark.seq++}`;
}
