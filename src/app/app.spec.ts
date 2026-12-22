import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { IMAGE_LOADER } from '@angular/common';
import { App } from './app';
import { Home } from './pages/home';
import { localImageLoader } from './shared/image-loader';
import { PROJECTS } from './data/projects';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([{ path: '', component: Home }]), { provide: IMAGE_LOADER, useValue: localImageLoader }],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the header and footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-header')).toBeTruthy();
    expect(el.querySelector('footer')?.textContent).toContain(String(new Date().getFullYear()));
  });
});

describe('Home', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([]), { provide: IMAGE_LOADER, useValue: localImageLoader }],
    }),
  );

  it('renders the statement and every section', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Building software systems');
    for (const id of ['about', 'expertise', 'projects', 'journey', 'interests', 'writing', 'contact']) {
      expect(el.querySelector('#' + id), id).toBeTruthy();
    }
  });

  it('renders every project without inventing links', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    for (const p of PROJECTS) expect(el.textContent).toContain(p.name);
    const githubLinks = el.querySelectorAll('a[href*="github.com"]').length;
    expect(githubLinks).toBe(PROJECTS.filter((p) => p.github).length);
  });
});

describe('localImageLoader', () => {
  it('maps a base name and width to a generated file', () => {
    expect(localImageLoader({ src: 'images/x', width: 640 })).toBe('images/x-640.webp');
    expect(localImageLoader({ src: 'images/x', loaderParams: { max: 1200 } })).toBe('images/x-1200.webp');
  });
});
