import { Component, AfterViewInit } from '@angular/core';
import { NavbarComponent } from '../components/navbar/navbar.component';
import { HeroComponent } from '../components/hero/hero.component';
import { ProblemComponent } from '../components/problem/problem.component';
import { ProofComponent } from '../components/proof/proof.component';
import { HowItWorksComponent } from '../components/how-it-works/how-it-works.component';
import { PricingFaqComponent } from '../components/pricing-faq/pricing-faq.component';
import { FinalCtaComponent } from '../components/final-cta/final-cta.component';
import { FooterComponent } from '../components/footer/footer.component';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-landing-page',
  imports: [
    NavbarComponent,
    HeroComponent,
    ProblemComponent,
    ProofComponent,
    HowItWorksComponent,
    PricingFaqComponent,
    FinalCtaComponent,
    FooterComponent
  ],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.css'
})
export class LandingPageComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    // Refresh ScrollTrigger positions after all child components are loaded & styles stabilized
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    // Also register a window listener for full resource load (like fonts & images)
    if (typeof window !== 'undefined') {
      window.addEventListener('load', () => {
        ScrollTrigger.refresh();
      });
    }
  }
}
