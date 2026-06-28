import { Component, AfterViewInit } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-pricing-faq',
  imports: [],
  templateUrl: './pricing-faq.component.html',
  styleUrl: './pricing-faq.component.css'
})
export class PricingFaqComponent implements AfterViewInit {
  openFaqIndex: number | null = null;

  faqs: FaqItem[] = [
    {
      question: 'Is collecting student memories complicated?',
      answer: 'Not at all. We provide a simple step-by-step submission system, so every student can upload their photo and memories individually while we handle all the organization behind the scenes.'
    },
    {
      question: 'How long does the process take?',
      answer: 'Most projects are completed within 3–7 days after receiving all required content from your class.'
    },
    {
      question: 'Can the website be customized?',
      answer: 'Yes. Colors, sections, layouts, school branding, and special pages can all be tailored to match your class identity.'
    },
    {
      question: 'Will the website stay online after launch?',
      answer: 'Yes. Your website goes live after launch and can remain accessible long-term. Custom domains and renewals can be managed anytime if needed.'
    },
    {
      question: 'Can we explore a real example first?',
      answer: 'Absolutely. You can explore a live production demo by clicking the "View Live Demo" button and experiencing a real Memora graduation website.'
    }
  ];

  ngAfterViewInit(): void {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#pricing',
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });

    tl.fromTo('#pricing .reveal-pricing-fade',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.1, duration: 1.0, ease: 'power3.out', immediateRender: false }
    )
      .fromTo('#pricing .reveal-pricing-text',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, ease: 'power3.out', immediateRender: false },
        '-=0.8'
      )
      .fromTo('#pricing .reveal-pricing-card',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.15, duration: 1.0, ease: 'power3.out', immediateRender: false },
        '-=0.8'
      );
  }

  toggleFaq(index: number): void {
    if (this.openFaqIndex === index) {
      this.openFaqIndex = null;
    } else {
      this.openFaqIndex = index;
    }
  }
}
