import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { tap, catchError, switchMap } from 'rxjs/operators';
import { AuthResponse, LoginCredentials, RegisterCredentials, User } from '../models/user.model';

const STORAGE_KEY = 'verdant.session';
const ACCESS_TOKEN_KEY = 'verdant.accessToken';
const REFRESH_TOKEN_KEY = 'verdant.refreshToken';

export const API_BASE = '';

/**
 * Google Sign-In OAuth 2.0 Web Client ID — must match the one configured in
 * auth-service application.properties (google.client-id). Create one at:
 * https://console.cloud.google.com/apis/credentials  (Web application,
 * authorized JavaScript origin = http://localhost:4200)
 */
export const GOOGLE_CLIENT_ID = '44417195297-v0nst05a8eftbsg2p7i4tsvki2bbb4dh.apps.googleusercontent.com';

export interface BackendLoginResponse {
  accessToken: string;
  refreshToken: string;
  userId: string;
  username: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _user = signal<User | null>(this.restoreUser());
  readonly user = this._user.asReadonly();
  readonly isAuthenticated = computed(() => this._user() !== null);

  constructor(private http: HttpClient) {}

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    return this.http
      .post<BackendLoginResponse>(`${API_BASE}/auth/login`, {
        username: credentials.username,
        password: credentials.password,
      })
      .pipe(
        tap((res) => this.storeTokens(res.accessToken, res.refreshToken)),
        switchMap((res) => {
          const user: User = {
            id: res.userId,
            username: res.username,
            email: '',
            name: res.username,
            role: res.role,
            joinedAt: new Date(),
            avatarSeed: res.username,
          };
          return of({ user, token: res.accessToken, refreshToken: res.refreshToken });
        }),
        catchError((err) => {
          const msg =
            err.error?.message ?? err.error?.error ?? 'Login failed. Please check your credentials.';
          return throwError(() => new Error(msg));
        }),
      );
  }

  googleLogin(idToken: string): Observable<AuthResponse> {
    return this.http
      .post<BackendLoginResponse>(`${API_BASE}/auth/google`, { idToken })
      .pipe(
        tap((res) => this.storeTokens(res.accessToken, res.refreshToken)),
        switchMap((res) => {
          const user: User = {
            id: res.userId,
            username: res.username,
            email: '',
            name: res.username,
            role: res.role,
            joinedAt: new Date(),
            avatarSeed: res.username,
          };
          return of({ user, token: res.accessToken, refreshToken: res.refreshToken });
        }),
        catchError((err) => {
          const msg =
            err.error?.message ?? err.error?.error ?? 'Google sign-in failed. Please try again.';
          return throwError(() => new Error(msg));
        }),
      );
  }

  refreshAccessToken(): Observable<BackendLoginResponse> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      return throwError(() => new Error('No refresh token available.'));
    }
    return this.http
      .post<BackendLoginResponse>(`${API_BASE}/auth/refresh`, { refreshToken })
      .pipe(tap((res) => this.storeTokens(res.accessToken, res.refreshToken)));
  }

  register(payload: RegisterCredentials): Observable<AuthResponse> {
    if (!payload.acceptedTerms) {
      return throwError(() => new Error("You'll need to accept the terms before joining the garden."));
    }
    return this.http
      .post<BackendLoginResponse>(`${API_BASE}/auth/register`, {
        username: payload.username,
        email: payload.email,
        password: payload.password,
      })
      .pipe(
        tap((res) => this.storeTokens(res.accessToken, res.refreshToken)),
        switchMap((res) => {
          const user: User = {
            id: res.userId,
            username: res.username,
            email: payload.email,
            name: payload.name || res.username,
            role: res.role,
            joinedAt: new Date(),
            avatarSeed: res.username,
          };
          return of({ user, token: res.accessToken, refreshToken: res.refreshToken });
        }),
        catchError((err) => {
          let msg = err.error?.message ?? err.error?.error;
          if (!msg) {
            msg = err.status === 409
              ? 'That username or email is already taken.'
              : 'Registration failed. Please try again.';
          }
          return throwError(() => new Error(msg));
        }),
      );
  }

  persistSession(response: AuthResponse): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(response));
    this._user.set(response.user);
  }

  updateUser(user: User): void {
    this._user.set(user);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as AuthResponse) : null;
      const next: AuthResponse = parsed
        ? { ...parsed, user }
        : { user, token: this.getAccessToken() ?? '', refreshToken: this.getRefreshToken() ?? undefined };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }

  logout(): void {
    const refreshToken = this.getRefreshToken();
    if (refreshToken) {
      this.http.post(`${API_BASE}/auth/logout`, { refreshToken }).subscribe({ error: () => {} });
    }
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    this._user.set(null);
  }

  getAccessToken(): string | null {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  }

  private storeTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as AuthResponse;
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...parsed, token: accessToken, refreshToken }));
    } catch {
      // ignore storage errors
    }
  }

  private restoreUser(): User | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as AuthResponse;
      return parsed.user ?? null;
    } catch {
      return null;
    }
  }
}
