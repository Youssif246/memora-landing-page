import { Component, AfterViewInit } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-final-cta',
  imports: [],
  templateUrl: './final-cta.component.html',
  styleUrl: './final-cta.component.css'
})
export class FinalCtaComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#final-cta',
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });

    tl.fromTo('#final-cta .reveal-cta-text',
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.0, ease: 'power3.out', immediateRender: false }
    )
    .fromTo('#final-cta .reveal-cta-fade',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.1, duration: 1.0, ease: 'power3.out', immediateRender: false },
      '-=0.8'
    );

    // Breathing pulse for the glow beam (purely decorative)
    gsap.to('.cta-glow-beam', {
      scale: 1.1,
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }
}
