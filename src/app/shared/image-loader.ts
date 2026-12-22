import { ImageLoaderConfig } from '@angular/common';

/**
 * Images live in /public/images as `<name>-<width>.webp`, generated at the
 * widths listed in each template's ngSrcset. `ngSrc` is the name without suffix.
 */
export function localImageLoader({ src, width, loaderParams }: ImageLoaderConfig): string {
  const w = width ?? (loaderParams?.['max'] as number);
  return `${src}-${w}.webp`;
}
