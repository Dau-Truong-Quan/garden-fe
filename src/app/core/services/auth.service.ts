import { Injectable, signal, computed } from '@angular/core';
import { Observable, of, throwError, delay } from 'rxjs';
import { AuthResponse, LoginCredentials, RegisterCredentials, User } from '../models/user.model';

const STORAGE_KEY = 'verdant.session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _user = signal<User | null>(this.restoreUser());
  readonly user = this._user.asReadonly();
  readonly isAuthenticated = computed(() => this._user() !== null);

  /**
   * Sign in. In a real app this would hit an API. Here we accept any
   * email/password combo of plausible shape so the demo flows end-to-end.
   */
  login(credentials: LoginCredentials): Observable<AuthResponse> {
    // Simulate latency for realistic UX (loading states, etc.)
    if (!this.isEmailValid(credentials.email)) {
      return throwError(() => new Error('That email address looks unusual. Please check the spelling.')).pipe(delay(700));
    }
    if (credentials.password.length < 6) {
      return throwError(() => new Error('Password should be at least 6 characters.')).pipe(delay(700));
    }

    const user: User = {
      id: this.makeId(),
      email: credentials.email,
      name: this.guessNameFromEmail(credentials.email),
      joinedAt: new Date(),
      avatarSeed: credentials.email,
    };
    const response: AuthResponse = { user, token: this.makeToken() };

    return of(response).pipe(delay(900));
  }

  register(payload: RegisterCredentials): Observable<AuthResponse> {
    if (!payload.acceptedTerms) {
      return throwError(() => new Error('You\'ll need to accept the terms before joining the garden.')).pipe(delay(500));
    }
    if (!this.isEmailValid(payload.email)) {
      return throwError(() => new Error('That email address looks unusual.')).pipe(delay(700));
    }
    if (payload.password.length < 8) {
      return throwError(() => new Error('Pick a password of 8 characters or more.')).pipe(delay(700));
    }
    const user: User = {
      id: this.makeId(),
      email: payload.email,
      name: payload.name,
      joinedAt: new Date(),
      avatarSeed: payload.email,
    };
    return of({ user, token: this.makeToken() }).pipe(delay(900));
  }

  persistSession(response: AuthResponse): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(response));
    this._user.set(response.user);
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY);
    this._user.set(null);
  }

  // === helpers ===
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

  private isEmailValid(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  private guessNameFromEmail(email: string): string {
    const local = email.split('@')[0] ?? 'friend';
    return local.charAt(0).toUpperCase() + local.slice(1).replace(/[._-]/g, ' ');
  }

  private makeId(): string {
    return 'usr_' + Math.random().toString(36).slice(2, 10);
  }

  private makeToken(): string {
    return 'tok_' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  }
}
