import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth-service';
import { Router } from '@angular/router';
export const authguardGuard: CanActivateFn = () => {
  const _authservic = inject(AuthService);
  const _router = inject(Router);
  if (_authservic.isLoggedIn()) return true;
  _router.navigate(['/login']);
  return false;
};
