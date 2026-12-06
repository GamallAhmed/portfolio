import { Component } from '@angular/core';
import { NAV_LINKS, PROFILE, SOCIAL_LINKS } from '../../../core/data/portfolio.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  readonly currentYear = new Date().getFullYear();
  readonly links = NAV_LINKS;
  readonly socials = SOCIAL_LINKS;
  readonly profile = PROFILE;
}
