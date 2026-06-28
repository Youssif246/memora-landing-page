import { Component, AfterViewInit } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-problem',
  imports: [],
  templateUrl: './problem.component.html',
  styleUrl: './problem.component.css'
})
export class ProblemComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#problem',
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });

    tl.fromTo('#problem .reveal-text',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.0, ease: 'power3.out', immediateRender: false }
    )
    .fromTo('#problem .reveal-fade',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.0, ease: 'power3.out', immediateRender: false },
      '-=0.8'
    )
    .fromTo('#problem .reveal-card',
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.15, duration: 1.0, ease: 'power3.out', immediateRender: false },
      '-=0.8'
    );
  }
}
