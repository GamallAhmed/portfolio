import { Component } from '@angular/core';
import { RevealDirective } from '../../../../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../../../../shared/components/section-heading/section-heading.component';
import { SKILL_GROUPS } from '../../../../../core/data/portfolio.data';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [RevealDirective, SectionHeadingComponent],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css',
})
export class SkillsComponent {
  readonly groups = SKILL_GROUPS;
}
