import { CommonModule } from '@angular/common';
import { Component, OnInit, HostListener } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports:[CommonModule,RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  images = [
    'https://c7.alamy.com/comp/2HWRPME/two-hairdressers-styling-a-female-client-hair-at-the-beauty-salon-2HWRPME.jpg',
    'https://vurvesalon.com/wp-content/uploads/2023/04/Skin-care.png',
    'https://helibeauty.com/wp-content/uploads/2023/02/0-Header-2.jpg'
  ];

  currentIndex = 0;

  serviceList = [
    { name: 'Hair', img: this.images[0] },
    { name: 'Skin', img: this.images[1] },
    { name: 'Makeup', img: this.images[2] }
  ];

  ngOnInit() {
    setInterval(() => {
      this.currentIndex =
        (this.currentIndex + 1) % this.images.length;
    }, 4000);
  }

  // 🔥 SCROLL ANIMATION
  @HostListener('window:scroll', [])
  onScroll() {
    const elements = document.querySelectorAll('.reveal');

    elements.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 100) {
        el.classList.add('active');
      }
    });
  }
}