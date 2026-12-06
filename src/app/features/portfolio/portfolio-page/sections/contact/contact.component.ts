import { Component, OnDestroy, signal } from '@angular/core';
import { RevealDirective } from '../../../../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../../../../shared/components/section-heading/section-heading.component';
import { PROFILE, SOCIAL_LINKS } from '../../../../../core/data/portfolio.data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RevealDirective, SectionHeadingComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent implements OnDestroy {
  readonly email = PROFILE.email;
  readonly resumeUrl = PROFILE.resumeUrl;
  readonly socials = SOCIAL_LINKS.filter(s => s.label !== 'Email');
  readonly copied = signal(false);
  private timer?: ReturnType<typeof setTimeout>;

  async copyEmail() {
    try {
      await navigator.clipboard.writeText(this.email);
      this.copied.set(true);
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.copied.set(false), 2000);
    } catch {
      window.location.href = `mailto:${this.email}`;
    }
  }

  ngOnDestroy() {
    clearTimeout(this.timer);
  }
}
