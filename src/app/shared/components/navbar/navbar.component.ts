import { AfterViewInit, Component, HostListener, OnDestroy, inject, signal } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';
import { NAV_LINKS, PROFILE } from '../../../core/data/portfolio.data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements AfterViewInit, OnDestroy {
  readonly themeService = inject(ThemeService);
  readonly links = NAV_LINKS;
  readonly resumeUrl = PROFILE.resumeUrl;

  readonly scrolled = signal(false);
  readonly progress = signal(0);
  readonly activeId = signal('hero');
  readonly menuOpen = signal(false);

  private observer?: IntersectionObserver;

  @HostListener('window:scroll')
  onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.scrolled.set(y > 20);
    this.progress.set(max > 0 ? Math.min(100, (y / max) * 100) : 0);
  }

  @HostListener('window:keydown.escape')
  closeMenu() {
    this.menuOpen.set(false);
  }

  toggleMenu() {
    this.menuOpen.update(v => !v);
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  ngAfterViewInit() {
    this.onScroll();
    if (typeof IntersectionObserver === 'undefined') return;

    // Highlight the nav link of the section currently in the middle of the viewport
    this.observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.activeId.set(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const link of this.links) {
      const section = document.getElementById(link.id);
      if (section) this.observer.observe(section);
    }
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
