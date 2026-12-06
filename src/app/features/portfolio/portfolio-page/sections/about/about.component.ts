import { Component } from '@angular/core';
import { RevealDirective } from '../../../../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../../../../shared/components/section-heading/section-heading.component';
import { HIGHLIGHTS, PROFILE } from '../../../../../core/data/portfolio.data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RevealDirective, SectionHeadingComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  readonly highlights = HIGHLIGHTS;
  readonly profile = PROFILE;
}
