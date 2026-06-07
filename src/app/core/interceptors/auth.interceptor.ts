import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize, shareReplay, switchMap } from 'rxjs/operators';
import { AuthService, BackendLoginResponse } from '../services/auth.service';

let refreshRequest$: Observable<BackendLoginResponse> | null = null;

function withBearerToken(req: HttpRequest<unknown>, token: string): HttpRequest<unknown> {
  return req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
}

function isAuthRequest(req: HttpRequest<unknown>): boolean {
  return new URL(req.url, window.location.origin).pathname.startsWith('/auth/');
}

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  const auth = inject(AuthService);

  const token = auth.getAccessToken();
  const authReq = token && !isAuthRequest(req) ? withBearerToken(req, token) : req;

  return next(authReq).pipe(
    catchError((err: HttpErrorResponse) => {
      // On 401 from a protected endpoint, try to refresh once
      if (err.status === 401 && !isAuthRequest(req) && auth.getRefreshToken()) {
        if (!refreshRequest$) {
          refreshRequest$ = auth.refreshAccessToken().pipe(
            finalize(() => {
              refreshRequest$ = null;
            }),
            shareReplay({ bufferSize: 1, refCount: false }),
          );
        }

        return refreshRequest$.pipe(
          switchMap((refreshRes) => {
            return next(withBearerToken(req, refreshRes.accessToken));
          }),
          catchError((refreshErr) => {
            auth.logout();
            return throwError(() => refreshErr);
          }),
        );
      }
      return throwError(() => err);
    }),
  );
};
