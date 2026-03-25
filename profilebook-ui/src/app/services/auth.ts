import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../api.config';

export interface AuthResponse {
  token: string;
  email: string;
  role: string;
  username: string;
  fullName: string;
}

interface JwtPayload {
  exp?: number;
  role?: string | string[];
  unique_name?: string;
  email?: string;
  'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'?: string | string[];
  'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly tokenKey = 'token';

  constructor(private http: HttpClient) {}

  register(data: {
    fullName: string;
    username: string;
    email: string;
    password: string;
  }): Observable<string> {
    return this.http.post(`${API_BASE_URL}/Auth/register`, data, { responseType: 'text' });
  }

  login(data: { email: string; password: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${API_BASE_URL}/Auth/login`, data);
  }

  saveToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string | null {
    const token = localStorage.getItem(this.tokenKey);

    if (!token) {
      return null;
    }

    if (this.isTokenExpired(token)) {
      this.logout();
      return null;
    }

    return token;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    const payload = this.getPayload();
    const role = payload?.role ?? payload?.['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];

    if (Array.isArray(role)) {
      return role.includes('Admin');
    }

    return role === 'Admin';
  }

  getDisplayName(): string {
    const payload = this.getPayload();
    return payload?.unique_name
      ?? payload?.['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name']
      ?? 'Signed in user';
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
  }

  private getPayload(): JwtPayload | null {
    const token = localStorage.getItem(this.tokenKey);
    if (!token) {
      return null;
    }

    try {
      const [, payload] = token.split('.');
      if (!payload) {
        return null;
      }

      return JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/'))) as JwtPayload;
    } catch {
      return null;
    }
  }

  private isTokenExpired(token: string): boolean {
    try {
      const [, payload] = token.split('.');
      if (!payload) {
        return true;
      }

      const decoded = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/'))) as JwtPayload;
      if (!decoded.exp) {
        return false;
      }

      return decoded.exp * 1000 <= Date.now();
    } catch {
      return true;
    }
  }
}
