import { Directive, ElementRef, afterNextRender, inject, input, DestroyRef } from '@angular/core';

/**
 * Fades an element in when it enters the viewport.
 * Only elements that start below the fold are hidden, so server-rendered
 * content above the fold never flashes, and without JS everything is visible.
 */
@Directive({ selector: '[appReveal]' })
export class RevealDirective {
  readonly appReveal = input<number | string>('');

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!('IntersectionObserver' in window)) return;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

      const delay = this.appReveal();
      if (delay !== '') el.style.setProperty('--reveal-delay', `${delay}ms`);
      el.classList.add('reveal-pending');

      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            el.classList.add('reveal-in');
            el.classList.remove('reveal-pending');
            io.disconnect();
          }
        },
        { rootMargin: '0px 0px -8% 0px' },
      );
      io.observe(el);
      destroyRef.onDestroy(() => io.disconnect());
    });
  }
}
