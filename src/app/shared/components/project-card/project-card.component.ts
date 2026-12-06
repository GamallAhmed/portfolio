import { Component, computed, input } from '@angular/core';
import { Project } from '../../../core/data/portfolio.data';

@Component({
  selector: 'app-project-card',
  standalone: true,
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.css',
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();
  readonly index = input(0);

  readonly number = computed(() => String(this.index() + 1).padStart(2, '0'));
  readonly hasLinks = computed(() => !!this.project().liveUrl || !!this.project().githubUrl);
}
