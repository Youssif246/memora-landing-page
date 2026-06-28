import { Component, AfterViewInit } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    // Short delay so Angular finishes rendering the DOM
    setTimeout(() => {
      this.initAnimations();
    }, 100);
  }

  private initAnimations(): void {
    try {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      // Glow meshes fade in
      const glows = document.querySelectorAll('.glow-1, .glow-2');
      if (glows.length) {
        tl.fromTo(
          Array.from(glows),
          { opacity: 0, scale: 0.8 },
          { opacity: 0.15, scale: 1, duration: 2.5, stagger: 0.3 },
          0
        );
      }

      // Hero title words animate in
      const words = document.querySelectorAll('.hero-title .word');
      if (words.length) {
        tl.fromTo(
          Array.from(words),
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, stagger: 0.1 },
          0.2
        );
      }

      // Subtitle
      const subtitle = document.querySelector('.hero-subtitle');
      if (subtitle) {
        tl.fromTo(
          subtitle,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.0 },
          '-=0.7'
        );
      }

      // CTA buttons
      const actions = document.querySelector('.hero-actions');
      if (actions) {
        tl.fromTo(
          actions,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          '-=0.6'
        );
      }

      // Mockup image entrance
      const heroImage = document.querySelector('.reveal-hero-image');
      if (heroImage) {
        tl.fromTo(
          heroImage,
          { scale: 0.92, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.5 },
          '-=1.0'
        );

        // Idle floating for the mockup image after entrance
        tl.call(() => {
          gsap.to('.reveal-hero-image', {
            y: -10,
            duration: 6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          });
        });
      }

      // Scroll indicator
      const scrollIndicator = document.querySelector('.scroll-indicator');
      if (scrollIndicator) {
        tl.fromTo(
          scrollIndicator,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.5'
        );
      }

    } catch (err) {
      // If GSAP fails for any reason, make sure all elements are fully visible
      console.warn('Hero GSAP animation failed, falling back to visible state', err);
      this.forceVisibility();
    }
  }

  private forceVisibility(): void {
    const selectors = [
      '.hero-title .word',
      '.hero-subtitle',
      '.hero-actions',
      '.reveal-hero-image',
      '.scroll-indicator',
      '.glow-1',
      '.glow-2'
    ];
    selectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        (el as HTMLElement).style.opacity = '1';
        (el as HTMLElement).style.transform = 'none';
      });
    });
  }

  scrollToProblem(): void {
    const problemSection = document.getElementById('problem');
    if (problemSection) {
      problemSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
