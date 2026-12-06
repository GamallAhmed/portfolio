import { Component, computed, signal } from '@angular/core';
import { ProjectCardComponent } from '../../../../../shared/components/project-card/project-card.component';
import { SectionHeadingComponent } from '../../../../../shared/components/section-heading/section-heading.component';
import { RevealDirective } from '../../../../../shared/directives/reveal.directive';
import { PROJECTS, ProjectCategory, SOCIAL_LINKS } from '../../../../../core/data/portfolio.data';

type Filter = 'All' | ProjectCategory;

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ProjectCardComponent, SectionHeadingComponent, RevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {
  readonly filters: Filter[] = ['All', 'Angular', 'JavaScript'];
  readonly active = signal<Filter>('All');
  readonly githubUrl = SOCIAL_LINKS.find(s => s.label === 'GitHub')?.url ?? '#';

  readonly visible = computed(() =>
    this.active() === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === this.active()),
  );

  count(filter: Filter) {
    return filter === 'All' ? PROJECTS.length : PROJECTS.filter(p => p.category === filter).length;
  }
}
