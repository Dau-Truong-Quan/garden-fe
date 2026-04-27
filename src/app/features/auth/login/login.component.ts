import { AfterViewInit, Component, ElementRef, NgZone, ViewChild, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService, GOOGLE_CLIENT_ID } from '../../../core/services/auth.service';
import { BotanicalIllustrationComponent } from '../../../shared/components/botanical-illustration.component';
import { TranslateService } from '../../../core/services/translate.service';
import { TPipe } from '../../../shared/pipes/t.pipe';

declare const google: any;

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, BotanicalIllustrationComponent, TPipe],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements AfterViewInit {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private zone = inject(NgZone);
  protected tr = inject(TranslateService);

  @ViewChild('googleBtn') googleBtn?: ElementRef<HTMLDivElement>;

  loading = signal(false);
  formError = signal<string | null>(null);
  showPassword = signal(false);

  form = this.fb.nonNullable.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    remember: [true],
  });

  hasError(field: 'username' | 'password'): boolean {
    const c = this.form.controls[field];
    return c.invalid && (c.dirty || c.touched);
  }

  errorFor(field: 'username' | 'password'): string {
    this.tr.locale();
    const c = this.form.controls[field];
    if (!c.errors) return '';
    if (c.errors['required']) {
      return this.tr.t(field === 'username' ? 'login.error.usernameRequired' : 'login.error.passwordRequired');
    }
    if (c.errors['minlength']) return this.tr.t('login.error.passwordShort');
    return '';
  }

  submit() {
    this.formError.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    const value = this.form.getRawValue();
    this.auth.login(value).subscribe({
      next: (res) => {
        this.auth.persistSession(res);
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/dashboard';
        this.router.navigateByUrl(returnUrl);
      },
      error: (err: Error) => {
        this.loading.set(false);
        this.formError.set(err.message ?? this.tr.t('login.error.generic'));
      },
    });
  }

  onForgot() {
    this.formError.set(this.tr.t('login.error.forgotPreview'));
  }

  onSocial(provider: 'apple') {
    this.formError.set(this.tr.t('login.error.socialSoon', { provider: 'Apple' }));
  }

  // === Google Sign-In ============================================================
  ngAfterViewInit(): void {
    this.initGoogleButton();
  }

  private initGoogleButton(attempt = 0): void {
    // The GIS script in index.html loads async — wait briefly for it to attach `google` to window.
    if (typeof google === 'undefined' || !google?.accounts?.id) {
      if (attempt < 50) {
        setTimeout(() => this.initGoogleButton(attempt + 1), 100);
      }
      return;
    }

    google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (response: { credential: string }) => this.onGoogleCredential(response),
      ux_mode: 'popup',
    });

    if (this.googleBtn?.nativeElement) {
      google.accounts.id.renderButton(this.googleBtn.nativeElement, {
        theme: 'outline',
        size: 'large',
        text: 'signin_with',
        shape: 'rectangular',
        width: 320,
      });
    }
  }

  private onGoogleCredential(response: { credential: string }): void {
    // GIS callback fires outside Angular's zone — re-enter so signals/router work normally.
    this.zone.run(() => {
      this.formError.set(null);
      this.loading.set(true);
      this.auth.googleLogin(response.credential).subscribe({
        next: (res) => {
          this.auth.persistSession(res);
          const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/dashboard';
          this.router.navigateByUrl(returnUrl);
        },
        error: (err: Error) => {
          this.loading.set(false);
          this.formError.set(err.message ?? this.tr.t('login.error.generic'));
        },
      });
    });
  }
}
