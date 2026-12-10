import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { roleGuard } from './role.guard';

// KAN-17 : le back-office est réservé aux administrateurs.
describe('roleGuard (KAN-17)', () => {
  let router: jasmine.SpyObj<Router>;

  function runGuard(user: { role: 'ADMIN' | 'USER' } | null): boolean {
    const auth = {
      get isAuthenticated() { return !!user; },
      hasRole: (role: string) => user?.role === role,
    };
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useValue: auth },
        { provide: Router, useValue: router },
      ],
    });
    return TestBed.runInInjectionContext(() =>
      roleGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot)
    ) as boolean;
  }

  it('Given une session USER, When elle ouvre le tableau de bord, Then elle est envoyée vers /unauthorized', () => {
    expect(runGuard({ role: 'USER' })).toBeFalse();
    expect(router.navigate).toHaveBeenCalledWith(['/unauthorized']);
  });

  it('Given une session ADMIN, When elle ouvre le tableau de bord, Then l’accès est autorisé', () => {
    expect(runGuard({ role: 'ADMIN' })).toBeTrue();
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('Given aucun utilisateur connecté, When il ouvre le tableau de bord, Then l’accès est refusé', () => {
    expect(runGuard(null)).toBeFalse();
    expect(router.navigate).toHaveBeenCalledWith(['/unauthorized']);
  });
});
