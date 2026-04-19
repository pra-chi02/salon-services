import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-summary',
  imports: [CommonModule],
  templateUrl: './summary.html',
  styleUrl: './summary.css',
})
export class Summary {
  booking: any = null;

  ngOnInit() {
    const data = localStorage.getItem('booking');
    if (data) {
      this.booking = JSON.parse(data);
    }
  }
}
