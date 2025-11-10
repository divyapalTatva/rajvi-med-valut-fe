import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Router } from '@angular/router';
import { BloodGroup, Gender, Role } from '../../../shared/enums/enum';
import { RegistrationService } from '../registration.service';
import { CommonService } from '../../../shared/services/common.service';
import { MatIcon } from '@angular/material/icon';
import { RegisterDoctorRequest, RegisterPatientRequest } from '../models/register-request';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCardModule,
    MatSlideToggleModule,
    MatIcon],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
  selectedRole: Role | null = null;
  loading = false;
  Role = Role;
  genders = Object.values(Gender);
  roles = Object.values(Role);
  bloodGroups = Object.values(BloodGroup);
  doctorSpecializations: any;

  constructor(
    private fb: FormBuilder,
    private registrationService: RegistrationService,
    private commonService : CommonService,
    private snackbar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      middleName: [''],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      contactNumber: ['', Validators.required],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      gender: ['', Validators.required],
      dob: ['', Validators.required],
      city: ['', Validators.required],

      // Doctor-specific
      yearsOfExperience: [''],
      specialization: [''],
      hospitalName: [''],
      hospitalAddress: [''],
      hospitalContactNumber: [''],

      // Patient-specific
      bloodGroup: [''],
      height: [''],
      weight: [''],
      emergencyContactNumber: [''],
      alcoholAddiction: [false],
      tobaccoAddiction: [false],
      otherAddiction: [false]
    });

    this.loadDoctorSpecializations();
  }

  loadDoctorSpecializations(): void {
    this.commonService.getDoctorSpecializations().subscribe({
      next: (res) => {
        this.doctorSpecializations = res.data || [];
        console.log(this.doctorSpecializations);
      },
      error: () => {
        this.snackbar.open('Failed to load doctor specializations', 'Close', { duration: 3000 });
      }
    });
  }

  selectRole(role: Role) {
    this.selectedRole = role;
  }

  createAccount() {
    if (this.registerForm.invalid) {
      this.snackbar.open('Please fill all required fields', 'Close', { duration: 3000 });
      return;
    }
  
    if (!this.selectedRole) {
      this.snackbar.open('Please select a role before creating an account', 'Close', { duration: 3000 });
      return;
    }
  
    this.loading = true;
  
    const form = this.registerForm.value;
    let apiCall;
  
    if (this.selectedRole === Role.Doctor) {
      const doctorPayload: RegisterDoctorRequest = {
        firstName: form.firstName,
        middleName: form.middleName,
        lastName: form.lastName,
        emailAddress: form.emailAddress,
        phoneNumber: form.phoneNumber,
        gender: form.gender,
        city: form.city,
        dateOfBirth: form.dateOfBirth,
        password: form.password,
        yearsOfExperience: form.yearsOfExperience,
        hospitalName: form.hospitalName,
        hospitalAddress: form.hospitalAddress,
        hospitalCOntactNumber: form.hospitalCOntactNumber,
        qualification: form.qualification,
        specializationId: form.specializationId
      };
  
      apiCall = this.registrationService.registerDoctor(doctorPayload);
    } 
    else if (this.selectedRole === Role.Patient) {
      const patientPayload: RegisterPatientRequest = {
        firstName: form.firstName,
        middleName: form.middleName,
        lastName: form.lastName,
        emailAddress: form.emailAddress,
        phoneNumber: form.phoneNumber,
        gender: form.gender,
        city: form.city,
        dateOfBirth: form.dateOfBirth,
        password: form.password,
        bloodGroup: form.bloodGroup,
        emergencyContactNumber: form.emergencyContactNumber,
        hasAlcoholAddiction: form.alcoholAddiction,
        hasTobaccoAddiction: form.tobaccoAddiction,
        hasOtherAddiction: form.otherAddiction,
        heightInCms: form.heightInCms,
        weightInkg: form.weightInkg
      };
  
      apiCall = this.registrationService.registerPatient(patientPayload);
    }
  
    apiCall?.subscribe({
      next: (res) => {
        this.loading = false;
        this.snackbar.open(res.message, 'Close', { duration: 3000 });
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        this.loading = false;
        this.snackbar.open(err.error?.message || 'Registration failed', 'Close', { duration: 3000 });
      }
    });
  }

  backToLogin() {
    this.router.navigate(['/auth/login']);
  }
}
