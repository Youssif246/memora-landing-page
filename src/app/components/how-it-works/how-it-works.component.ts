import { Component, AfterViewInit } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-how-it-works',
  imports: [],
  templateUrl: './how-it-works.component.html',
  styleUrl: './how-it-works.component.css'
})
export class HowItWorksComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#how-it-works',
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });

    tl.fromTo('#how-it-works .reveal-how-fade',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.1, duration: 1.0, ease: 'power3.out', immediateRender: false }
    )
    .fromTo('#how-it-works .reveal-how-text',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.0, ease: 'power3.out', immediateRender: false },
      '-=0.8'
    )
    .fromTo('#how-it-works .reveal-how-step',
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.15, duration: 1.0, ease: 'power3.out', immediateRender: false },
      '-=0.8'
    );

    // Draw the timeline line on scroll
    gsap.fromTo('.timeline-progress',
      { width: '0%' },
      {
        width: '100%',
        scrollTrigger: {
          trigger: '#how-it-works .timeline-container',
          start: 'top 70%',
          end: 'bottom 60%',
          scrub: true
        }
      }
    );
  }
}
