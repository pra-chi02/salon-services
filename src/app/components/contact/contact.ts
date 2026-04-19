import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  contact = {
    name: '',
    email: '',
    message: ''
  };

  submitted = false;

  submitForm(form: NgForm) {
    if (form.invalid) return;

    console.log('Contact Data:', this.contact);

    this.submitted = true;

    setTimeout(() => {
      form.resetForm();
      this.submitted = false;
    }, 2000);
  }
}