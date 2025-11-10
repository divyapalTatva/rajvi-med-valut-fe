import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { RegisterDoctorRequest, RegisterPatientRequest } from './models/register-request';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../shared/utils/api-response';

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {
  private baseUrl = `${environment.apiBaseUrl}`;
  constructor(private http: HttpClient) { }

  registerDoctor(request : RegisterDoctorRequest) : Observable<ApiResponse<string>> {
    return this.http.post<ApiResponse<string>>(
          `${this.baseUrl}/doctor/add-doctor`,request
        );
    }

  registerPatient(request : RegisterPatientRequest) : Observable<ApiResponse<string>> {
      return this.http.post<ApiResponse<string>>(
            `${this.baseUrl}/patient/add-patient`,request
          );
      }
  }
