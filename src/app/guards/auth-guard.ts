import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

/**
 * Authguard for application
 * @param route
 * @param state 
 * @returns boolean representing if access was successful
 */
export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const isGlobalPage = state.url === '/login' || state.url === '/register';
  const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null
  const isLoggedIn = !!user;
  
  
  if (isLoggedIn && isGlobalPage){
    localStorage.clear();
  }

  if (!isLoggedIn && !isGlobalPage){
    router.navigate(['/login'])
    return false;
  }

  const allowedRoles = route.data?.['roles'] as string[] | undefined;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    router.navigate(['/dashboard']);
    return false;
  }

  return true;
};
