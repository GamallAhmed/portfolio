import { Component, input } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <div appReveal class="mb-14" [class.text-center]="center()">
      <span class="eyebrow">{{ index() }} · {{ eyebrow() }}</span>
      <h2 class="mt-3 text-3xl md:text-5xl font-bold tracking-tight">
        {{ title() }} <span class="text-gradient">{{ highlight() }}</span>
      </h2>
      @if (subtitle()) {
        <p class="mt-4 max-w-2xl text-muted leading-relaxed" [class.mx-auto]="center()">{{ subtitle() }}</p>
      }
    </div>
  `,
})
export class SectionHeadingComponent {
  readonly index = input('01');
  readonly eyebrow = input('');
  readonly title = input('');
  readonly highlight = input('');
  readonly subtitle = input('');
  readonly center = input(false);
}
