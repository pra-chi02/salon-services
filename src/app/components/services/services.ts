import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-services',
  imports: [CommonModule, RouterModule],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {

  // 🔥 CATEGORY
  selectedCategory = 'Hair';

  categories = ['Hair', 'Skin', 'Makeup', 'Nails'];

  // 🔥 POPUP STATE
  selectedService: any = null;

  // 🔥 DATA
  services: any = {
    Hair: [
      { name: 'Hair Cut', price: 500, img: 'https://cdn.shopify.com/s/files/1/0591/6422/9806/files/Feather_Cut.jpg?v=1763448831' },
      { name: 'Hair Spa', price: 1200, img: 'https://envi.in/wp-content/uploads/2022/10/hair-spa-treatment.webp' }
    ],
    Skin: [
      { name: 'Facial', price: 1500, img: 'https://fuchsiaspa.com/wp-content/uploads/Facials_Spa-01.jpg' },
      { name: 'Cleanup', price: 800, img: 'https://www.kapilssalon.com/wp-content/uploads/2025/07/D-tan-vs.-Cleanup-vs.-Facial-%E2%80%93-Whats-the-Difference-Heres-Everything-You-Need-to-Know.png' }
    ],
    Makeup: [
      { name: 'Bridal Makeup', price: 8000, img: 'https://image.wedmegood.com/resized/450X/uploads/member/4716990/1745662184_image4501.jpg?crop=2,125,1060,596' },
      { name: 'Party Makeup', price: 3000, img: 'https://lyrabeauty.in/wp-content/uploads/2025/11/dewy-glass-skin-night-makeup.jpg-617x1024.png' }
    ],
    Nails: [
      { name: 'Manicure', price: 700, img: 'https://static.wixstatic.com/media/28d39c_39fee459703c4ddcb33b511055322794~mv2.jpg/v1/fill/w_1000,h_750,al_c,q_85,usm_0.66_1.00_0.01/28d39c_39fee459703c4ddcb33b511055322794~mv2.jpg' },
      { name: 'Pedicure', price: 900, img: 'https://static.wixstatic.com/media/b9bbf0_73f7a43dd52e46c283f887de30ddeb21~mv2.jpg/v1/fill/w_733,h_490,al_c,lg_1,q_80,enc_avif,quality_auto/b9bbf0_73f7a43dd52e46c283f887de30ddeb21~mv2.jpg' }
    ]
  };

  // 🔥 CHANGE CATEGORY
  selectCategory(cat: string) {
    this.selectedCategory = cat;
  }

  // 🔥 OPEN POPUP
  openService(service: any) {
    this.selectedService = service;
  }

  // 🔥 CLOSE POPUP
  closePopup() {
    this.selectedService = null;
  }
}