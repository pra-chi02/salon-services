import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-booking',
  imports: [CommonModule, FormsModule],
  templateUrl: './booking.html',
  styleUrl: './booking.css',
})
export class Booking {

  // 🔥 FORM MODEL
  booking = {
    name: '',
    email: '',
    mobile: '',
    service: '',
    price: '',
    date: '',
    time: '',
    accept: false
  };

  // 🔥 TOGGLE SUMMARY
  showSummary = false;

  constructor(private route: ActivatedRoute) {}

  // 🔥 AUTO-FILL FROM SERVICE POPUP
  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['service']) {
        this.booking.service = params['service'];
      }
      if (params['price']) {
        this.booking.price = params['price'];
      }
    });
  }

  // 🔥 SUBMIT FORM
  submitForm(form: NgForm) {

    if (form.invalid) return;

    // 🔥 Save booking (optional)
    localStorage.setItem('booking', JSON.stringify(this.booking));

    // 🔥 Show summary
    this.showSummary = true;
  }

}