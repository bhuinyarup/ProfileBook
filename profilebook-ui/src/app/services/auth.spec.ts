import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth';
import { API_BASE_URL } from '../api.config';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  const createToken = (payload: Record<string, unknown>) => {
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const body = btoa(JSON.stringify(payload));
    return `${header}.${body}.signature`;
  };

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should send login requests to the API', () => {
    service.login({ email: 'demo@example.com', password: 'password123' }).subscribe();

    const request = httpMock.expectOne(`${API_BASE_URL}/Auth/login`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ email: 'demo@example.com', password: 'password123' });
  });

  it('should treat expired tokens as signed out', () => {
    service.saveToken(createToken({ exp: Math.floor(Date.now() / 1000) - 60 }));

    expect(service.getToken()).toBeNull();
    expect(service.isAuthenticated()).toBe(false);
  });

  it('should detect admin role from JWT claims', () => {
    service.saveToken(createToken({
      exp: Math.floor(Date.now() / 1000) + 3600,
      'http://schemas.microsoft.com/ws/2008/06/identity/claims/role': 'Admin',
      unique_name: 'adminuser'
    }));

    expect(service.isAdmin()).toBe(true);
    expect(service.getDisplayName()).toBe('adminuser');
  });
});
