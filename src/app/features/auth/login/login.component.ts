import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { BotanicalIllustrationComponent } from '../../../shared/components/botanical-illustration.component';
import { TranslateService } from '../../../core/services/translate.service';
import { TPipe } from '../../../shared/pipes/t.pipe';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, BotanicalIllustrationComponent, TPipe],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  protected tr = inject(TranslateService);

  loading = signal(false);
  formError = signal<string | null>(null);
  showPassword = signal(false);

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    remember: [true],
  });

  hasError(field: 'email' | 'password'): boolean {
    const c = this.form.controls[field];
    return c.invalid && (c.dirty || c.touched);
  }

  errorFor(field: 'email' | 'password'): string {
    this.tr.locale();
    const c = this.form.controls[field];
    if (!c.errors) return '';
    if (c.errors['required']) {
      return this.tr.t(field === 'email' ? 'login.error.emailRequired' : 'login.error.passwordRequired');
    }
    if (c.errors['email']) return this.tr.t('login.error.emailInvalid');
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

  onSocial(provider: 'google' | 'apple') {
    this.formError.set(this.tr.t('login.error.socialSoon', { provider: provider === 'google' ? 'Google' : 'Apple' }));
  }
}
