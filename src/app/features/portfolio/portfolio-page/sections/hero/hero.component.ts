import { AfterViewInit, Component, ElementRef, OnDestroy, inject, signal } from '@angular/core';
import gsap from 'gsap';
import { PROFILE, PROJECTS, SOCIAL_LINKS, TOTAL_SKILLS } from '../../../../../core/data/portfolio.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private ctx?: gsap.Context;
  private typingTimer?: ReturnType<typeof setTimeout>;

  readonly profile = PROFILE;
  readonly socials = SOCIAL_LINKS;
  readonly stats = [
    { value: `${PROFILE.yearsTeaching}+`, label: 'Years teaching' },
    { value: `${PROJECTS.length}+`, label: 'Projects built' },
    { value: `${TOTAL_SKILLS}+`, label: 'Technologies' },
  ];

  /** Text currently shown by the typing effect. */
  readonly typed = signal('');

  ngAfterViewInit() {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    if (reduceMotion) {
      this.typed.set(PROFILE.roles[0]);
    } else {
      this.startTyping();
      this.ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
        tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.8, delay: 0.1 })
          .from('.name-text span', { y: 80, opacity: 0, duration: 1, stagger: 0.12, skewY: 4 }, '-=0.4')
          .from('.hero-role', { y: 20, opacity: 0, duration: 0.8 }, '-=0.6')
          .from('.description', { y: 20, opacity: 0, duration: 0.8 }, '-=0.6')
          .from('.hero-btn', { y: 20, opacity: 0, duration: 0.7, stagger: 0.12 }, '-=0.5')
          .from('.hero-stat', { y: 20, opacity: 0, duration: 0.7, stagger: 0.1 }, '-=0.5')
          .from('.hero-visual', { scale: 0.9, opacity: 0, duration: 1.2 }, 0.3);
      }, this.host.nativeElement);
    }
  }

  /** Types each role, pauses, deletes it, then moves on to the next. */
  private startTyping() {
    const roles = PROFILE.roles;
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const word = roles[roleIndex];
      charIndex += deleting ? -1 : 1;
      this.typed.set(word.slice(0, charIndex));

      let delay = deleting ? 40 : 85;
      if (!deleting && charIndex === word.length) {
        deleting = true;
        delay = 1800;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 350;
      }
      this.typingTimer = setTimeout(tick, delay);
    };
    this.typingTimer = setTimeout(tick, 900);
  }

  ngOnDestroy() {
    clearTimeout(this.typingTimer);
    this.ctx?.revert();
  }
}
