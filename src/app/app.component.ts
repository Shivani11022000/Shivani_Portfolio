import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter, map, skip } from 'rxjs';
import { FooterComponent } from './components/footer/footer.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { NAV_ITEMS } from './data/navigation.data';
import { IconComponent } from './shared/icon/icon.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, NavbarComponent, FooterComponent, IconComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  private readonly url$ = inject(Router).events.pipe(
    filter((event) => event instanceof NavigationEnd),
    map((event) => event.urlAfterRedirects),
  );
  private readonly url = toSignal(this.url$, { initialValue: '/' });

  /** The page after the current one. The homepage has its own buttons, so it gets none. */
  protected readonly nextPage = computed(() => {
    const index = NAV_ITEMS.findIndex((item) => item.path === this.url());
    return index > 0 ? NAV_ITEMS[index + 1] : undefined;
  });

  constructor() {
    // Tell keyboard and screen-reader users that the page changed. skip(1) ignores the first load.
    this.url$.pipe(skip(1), takeUntilDestroyed()).subscribe(() => this.focusMain());
  }

  protected focusMain(): void {
    this.main().nativeElement.focus({ preventScroll: true });
  }
}
