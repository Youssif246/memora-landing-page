import { Component, AfterViewInit } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-proof',
  imports: [],
  templateUrl: './proof.component.html',
  styleUrl: './proof.component.css'
})
export class ProofComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#proof',
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });

    tl.fromTo('#proof .reveal-proof-visual',
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out', immediateRender: false }
    )
    .fromTo('#proof .reveal-proof-fade',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.1, duration: 1.0, ease: 'power3.out', immediateRender: false },
      '-=0.8'
    )
    .fromTo('#proof .reveal-proof-text',
      { y: 35, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.0, ease: 'power3.out', immediateRender: false },
      '-=0.8'
    );

    // Idle animations (independent of scroll trigger position)
    gsap.to('.ring-2', {
      rotation: 360,
      duration: 25,
      repeat: -1,
      ease: 'none'
    });

    gsap.to('.proof-glass-panel', {
      y: -8,
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }
}
