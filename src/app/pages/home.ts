import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Hero } from '../sections/hero/hero';
import { About } from '../sections/about/about';
import { Expertise } from '../sections/expertise/expertise';
import { Projects } from '../sections/projects/projects';
import { Journey } from '../sections/journey/journey';
import { Interests } from '../sections/interests/interests';
import { Writing } from '../sections/writing/writing';
import { Contact } from '../sections/contact/contact';
import { SITE } from '../seo';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Hero, About, Expertise, Projects, Journey, Interests, Writing, Contact],
  template: `
    <app-hero />
    <app-about />
    <app-expertise />
    <app-projects />
    <app-journey />
    <app-interests />
    <app-writing />
    <app-contact />
  `,
})
export class Home {
  constructor() {
    inject(Title).setTitle(SITE.title);
    inject(Meta).updateTag({ name: 'description', content: SITE.description });
  }
}
