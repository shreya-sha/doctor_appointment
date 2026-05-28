import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ApiService } from '../../core/api.service';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatButtonModule, MatCardModule, MatFormFieldModule, MatInputModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  private apiService = inject(ApiService);
  private authService = inject(AuthService);
  private formBuilder = inject(FormBuilder);

  message = signal('');
  registerMessage = signal('');
  loggedInUser = signal<any>(null);

  loginForm = this.formBuilder.group({
    email: ['', Validators.required],
    password: ['', Validators.required]
  });

  registerForm = this.formBuilder.group({
    fullName: ['', Validators.required],
    email: ['', Validators.required],
    mobileNo: ['', Validators.required],
    password: ['', Validators.required],
    age: [null],
    gender: [''],
    address: ['']
  });

  login() {
    if (this.loginForm.invalid) {
      this.message.set('Please enter email and password.');
      return;
    }

    this.apiService.login(this.loginForm.value).subscribe({
      next: (user) => {
        this.loggedInUser.set(user);
        this.message.set(`Welcome ${user.fullName}`);
        this.authService.login(user);
      },
      error: () => this.message.set('Invalid login details.')
    });
  }

  registerPatient() {
    if (this.registerForm.invalid) {
      this.registerMessage.set('Please enter required patient details.');
      return;
    }

    const formValue = this.registerForm.value;
    const user = {
      fullName: formValue.fullName,
      email: formValue.email,
      mobileNo: formValue.mobileNo,
      password: formValue.password,
      roleId: 0,
      roleName: 'Patient',
      isActive: true
    };

    this.apiService.createUser(user).subscribe({
      next: (createdUser) => {
        const patient = {
          userId: createdUser.id,
          fullName: formValue.fullName,
          email: formValue.email,
          mobileNo: formValue.mobileNo,
          age: formValue.age,
          gender: formValue.gender,
          address: formValue.address,
          isActive: true
        };

        this.apiService.createPatient(patient).subscribe({
          next: () => {
            this.registerMessage.set('Patient registered. You can login now.');
            this.registerForm.reset();
          },
          error: () => this.registerMessage.set('Login user created, but patient mobile number already exists.')
        });
      },
      error: () => this.registerMessage.set('Email or mobile number already exists for this project.')
    });
  }
}
