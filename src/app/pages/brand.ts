import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { LaMark } from '../shared/la-mark';
import { SITE } from '../seo';

interface Asset { file: string; name: string; use: string; bg: 'paper' | 'white' | 'ink' | 'photo' }

@Component({
  selector: 'app-brand',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LaMark],
  template: `
    <section class="section brand">
      <div class="wrap">
        <header class="section-head">
          <span class="label">identity — LA monogram</span>
          <h1>brand</h1>
        </header>

        <div class="concept">
          <app-la-mark class="draw" [size]="280" />
          <div>
            <p class="lead">One continuous stroke. The L descends, runs along the baseline and rises into the A — two letters built as one system.</p>
            <p class="body">The crossbar is the only element in the accent colour (#FF4F1A). Square terminals, a 4-unit stroke on a 48-unit grid, and a single baseline make the mark precise at 16 px and at poster size.</p>
          </div>
        </div>

        <ul class="assets">
          @for (a of assets; track a.file) {
            <li>
              <a [href]="'brand/' + a.file" download class="tile" [class]="'bg-' + a.bg">
                <img [src]="'brand/' + a.file" [alt]="a.name" loading="lazy" />
              </a>
              <p>{{ a.name }}</p>
              <p class="label">{{ a.use }} · {{ a.file }}</p>
            </li>
          }
        </ul>

        <a class="link back" routerLink="/">← back to portfolio</a>
      </div>
    </section>
  `,
  styles: `
    .brand h1 { font-size: clamp(40px, 7vw, 104px); }
    .concept { display: grid; grid-template-columns: auto 1fr; gap: var(--gutter); align-items: center; padding-bottom: 80px; }
    .concept .lead { max-width: 26ch; }
    .concept .body { margin-top: 20px; }
    .assets { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 32px 20px; }
    .tile { display: grid; place-items: center; aspect-ratio: 4 / 3; border: 1px solid var(--line); padding: 28px; transition: border-color var(--t-fast); }
    .tile:hover { border-color: var(--ink); }
    .tile { overflow: hidden; } .tile img { max-height: 140px; max-width: 100%; }
    .bg-white { background: #ffffff; } .bg-paper { background: #ebebe7; }
    .bg-ink { background: #111111; border-color: var(--line-strong); }
    .bg-photo { background: url(/images/luciano-work-640.webp) center / cover; }
    li p:first-of-type { margin-top: 10px; }
    .back { margin-top: 80px; }
    @media (max-width: 720px) { .concept { grid-template-columns: 1fr; } .concept app-la-mark { width: 160px !important; height: 160px !important; } }
  `,
})
export class Brand {
  protected readonly assets: Asset[] = [
    { file: 'la-mark.svg', name: 'Primary mark', use: 'default', bg: 'white' },
    { file: 'la-horizontal.svg', name: 'Horizontal lock-up', use: 'documents, headers', bg: 'white' },
    { file: 'la-mark-black.svg', name: 'Monochrome — black', use: 'print, single colour', bg: 'paper' },
    { file: 'la-mark-white.svg', name: 'Monochrome — white', use: 'dark backgrounds', bg: 'ink' },
    { file: 'la-mark-on-dark.svg', name: 'On dark, with accent', use: 'dark ui', bg: 'ink' },
    { file: 'la-app-icon.svg', name: 'App icon', use: 'mobile, pwa', bg: 'paper' },
    { file: 'favicon.svg', name: 'Favicon', use: 'browser tab, adapts to dark mode', bg: 'white' },
    { file: 'la-watermark.svg', name: 'Photo watermark', use: 'photographs, slides', bg: 'photo' },
  ];

  constructor() {
    inject(Title).setTitle(`Brand — ${SITE.name}`);
    inject(Meta).updateTag({ name: 'description', content: 'The LA monogram of Luciano Alfredo: concept and logo files.' });
  }
}
