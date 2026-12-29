import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { RegisterRequest } from '../models/user/register-request';
import { LoginRequest } from '../models/user/login-request';
import { AuthResponse } from '../models/auth/auth-response';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = '/api/auth';
  private router = inject(Router);

  isAuthenticated = signal(false);

  private http = inject(HttpClient);

  register(registerRequest: RegisterRequest): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/register`, registerRequest);
  }

  login(loginRequest: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, loginRequest).pipe(
      tap((response) => {
        sessionStorage.setItem('token', response.token);
        this.isAuthenticated.set(true);
      }),
    );
  }

  getAuthToken(): string | null {
    return sessionStorage.getItem('token');
  }

  logout(): void {
    sessionStorage.removeItem('token');
    this.isAuthenticated.set(false);
    this.router.navigate(['/']);
  }
}
