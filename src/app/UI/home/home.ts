import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  currentSlide = 0;
  slides = [
    {
      id: 0,
      url: 'https://nestdigital.com/wp-content/uploads/2025/10/2-4-scaled.jpg',
      alt: 'NeST Digital Service 1'
    },
    {
      id: 1,
      url: 'https://nestdigital.com/wp-content/uploads/2023/04/Rectangle-59-1.png',
      alt: 'NeST Digital Service 2'
    }
  ];

  ngOnInit() {
    this.startAutoSlide();
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }

  startAutoSlide() {
    setInterval(() => {
      this.nextSlide();
    }, 5000); // Change slide every 5 seconds
  }
}
