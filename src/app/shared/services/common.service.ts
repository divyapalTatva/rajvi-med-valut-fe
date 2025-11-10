import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { ApiResponse } from '../utils/api-response';
import { Observable, tap } from 'rxjs';
import { DoctoSpecializationResponse } from '../models/common-response';

@Injectable({
  providedIn: 'root'
})
export class CommonService {
    private baseUrl = `${environment.apiBaseUrl}/common`;
  
  constructor(private http: HttpClient) { }

  getDoctorSpecializations(): Observable<ApiResponse<DoctoSpecializationResponse>> {
    return this.http.get<ApiResponse<DoctoSpecializationResponse>>(
      `${this.baseUrl}/doctor-specializations`
    );
  }
}
