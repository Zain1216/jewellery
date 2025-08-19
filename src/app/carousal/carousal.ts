import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-carousal',
  imports: [],
  templateUrl: './carousal.html',
  styleUrl: './carousal.css'
})
export class Carousal implements OnInit, OnDestroy {
  private currentSlide = 0;
  private slides: HTMLElement[] = [];
  private dots: HTMLElement[] = [];
  private intervalId: any;

  ngOnInit() {
    // Wait for DOM to be ready
    setTimeout(() => {
      this.initializeCarousel();
    }, 100);
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private initializeCarousel() {
    const carousel = document.querySelector('.carousel-container');
    if (!carousel) return;

    this.slides = Array.from(document.querySelectorAll('.carousel-slide'));
    this.dots = Array.from(document.querySelectorAll('.dot'));
    
    if (this.slides.length === 0) return;

    // Set initial active slide
    this.showSlide(this.currentSlide);

    // Add event listeners
    this.addEventListeners();

    // Start auto-rotation
    this.startAutoRotation();
  }

  private addEventListeners() {
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    prevBtn?.addEventListener('click', () => this.previousSlide());
    nextBtn?.addEventListener('click', () => this.nextSlide());

    // Add click listeners to dots
    this.dots.forEach((dot, index) => {
      dot.addEventListener('click', () => this.showSlide(index));
    });
  }

  private startAutoRotation() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 5000); // Change slide every 5 seconds
  }

  private showSlide(index: number) {
    if (this.slides.length === 0) return;

    // Handle wrap-around
    if (index >= this.slides.length) {
      index = 0;
    } else if (index < 0) {
      index = this.slides.length - 1;
    }

    // Update slides
    this.slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });

    // Update dots
    this.dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });

    this.currentSlide = index;
  }

  private nextSlide() {
    this.showSlide(this.currentSlide + 1);
  }

  private previousSlide() {
    this.showSlide(this.currentSlide - 1);
  }
}
