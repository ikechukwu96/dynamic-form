import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-register',
  imports: [ RouterModule, FormsModule, ReactiveFormsModule, CommonModule,],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register implements OnInit {
  registrationForm!: FormGroup;
  plans = ['Basic', 'Premium', 'Student'];
  showModal: boolean = false;

  ngOnInit() {
    this.registrationForm = new FormGroup({
      firstName: new FormControl('', [Validators.required, Validators.minLength(2)]),
      lastName: new FormControl('', [Validators.required, Validators.minLength(2)]),
      email: new FormControl('', [Validators.required, Validators.email]),
      age: new FormControl('', [Validators.required, Validators.min(1), Validators.max(120)]),
      plan: new FormControl('', [Validators.required]),
      agree: new FormControl(false, [Validators.requiredTrue])
    });
  }

  get f() { return this.registrationForm.controls; }

  onSubmit() {
    if (this.registrationForm.valid) {
      // Save user data to localStorage
      const userData = this.registrationForm.value;
      let users = [];
      const savedUsers = localStorage.getItem('gymUsers');
      if (savedUsers) {
        users = JSON.parse(savedUsers);
      }
      users.push(userData);
      localStorage.setItem('gymUsers', JSON.stringify(users));

      // Show the modal (do NOT reset form yet)
      this.showModal = true;
    } else {
      this.registrationForm.markAllAsTouched();
    }
  }

  closeModal() {
    this.showModal = false;
    this.registrationForm.reset();
  }
}

