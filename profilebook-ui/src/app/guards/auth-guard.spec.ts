import { TestBed } from '@angular/core/testing';
import { CanActivateFn, provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { authGuard, adminGuard } from './auth-guard';
import { AuthService } from '../services/auth';

describe('authGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => authGuard(...guardParameters));

  const executeAdminGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => adminGuard(...guardParameters));

  let authService: {
    isAuthenticated: ReturnType<typeof vi.fn>;
    isAdmin: ReturnType<typeof vi.fn>;
  };
  let router: Router;

  beforeEach(() => {
    authService = {
      isAuthenticated: vi.fn(),
      isAdmin: vi.fn()
    };

    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: authService }
      ]
    });

    router = TestBed.inject(Router);
    vi.spyOn(router, 'navigate').mockResolvedValue(true);
  });

  it('should allow authenticated users', () => {
    authService.isAuthenticated.mockReturnValue(true);

    expect(executeGuard({} as never, {} as never)).toBe(true);
  });

  it('should redirect unauthenticated users', () => {
    authService.isAuthenticated.mockReturnValue(false);

    expect(executeGuard({} as never, {} as never)).toBe(false);
    expect(router.navigate).toHaveBeenCalled();
  });

  it('should allow admins into admin routes', () => {
    authService.isAuthenticated.mockReturnValue(true);
    authService.isAdmin.mockReturnValue(true);

    expect(executeAdminGuard({} as never, {} as never)).toBe(true);
  });
});
