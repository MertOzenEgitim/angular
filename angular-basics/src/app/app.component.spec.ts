import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { BadgeComponent } from './badge/badge.component';
import { MessageCardComponent } from './message-card/message-card.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        AppComponent,
        MessageCardComponent,
        BadgeComponent
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'Gelen Kutusu'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('Gelen Kutusu');
  });

  // Updated in episode 03: the heading now comes from the title property (interpolation).
  it('should render the title in the heading', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Gelen Kutusu');
  });

  it('should render a message card', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-message-card')).toBeTruthy();
  });
});