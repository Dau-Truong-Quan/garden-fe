import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { BotanicalIllustrationComponent } from '../../../shared/components/botanical-illustration.component';
import { TranslateService } from '../../../core/services/translate.service';
import { TPipe } from '../../../shared/pipes/t.pipe';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, BotanicalIllustrationComponent, TPipe],
  template: `
    <section class="reg">
      <div class="reg__form-wrap">
        <div class="reg__form">
          <a routerLink="/" class="reg__back">{{ 'register.back' | t }}</a>
          <span class="eyebrow">{{ 'register.eyebrow' | t }}</span>
          <h1 class="reg__title">{{ 'register.title.l' | t }}<br><em>{{ 'register.title.r' | t }}</em></h1>
          <p class="reg__sub">{{ 'register.sub' | t }}</p>

          <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
            <div class="field" [class.field--error]="hasError('name')">
              <label for="name">{{ 'register.field.name' | t }}</label>
              <input id="name" type="text" formControlName="name" autocomplete="name" [placeholder]="'register.field.name.placeholder' | t" />
              @if (hasError('name')) { <small class="field__msg">{{ 'register.field.name.error' | t }}</small> }
            </div>

            <div class="field" [class.field--error]="hasError('username')">
              <label for="username">{{ 'register.field.username' | t }}</label>
              <input id="username" type="text" formControlName="username" autocomplete="username" [placeholder]="'register.field.username.placeholder' | t" />
              @if (hasError('username')) { <small class="field__msg">{{ errorFor('username') }}</small> }
            </div>

            <div class="field" [class.field--error]="hasError('email')">
              <label for="email">{{ 'register.field.email' | t }}</label>
              <input id="email" type="email" formControlName="email" autocomplete="email" placeholder="hello@example.com" />
              @if (hasError('email')) { <small class="field__msg">{{ errorFor('email') }}</small> }
            </div>

            <div class="field" [class.field--error]="hasError('password')">
              <div class="field__label-row">
                <label for="password">{{ 'register.field.password' | t }}</label>
                <span class="strength" [attr.data-level]="strength()">{{ strengthLabel() }}</span>
              </div>
              <input id="password" type="password" formControlName="password" autocomplete="new-password" [placeholder]="'register.field.password.placeholder' | t" />
              <div class="strength-bar"><span [style.width.%]="strengthPct()"></span></div>
              @if (hasError('password')) { <small class="field__msg">{{ errorFor('password') }}</small> }
            </div>

            <label class="check check--block">
              <input type="checkbox" formControlName="acceptedTerms" />
              <span class="check__box" aria-hidden="true">
                <svg viewBox="0 0 12 10" width="10" height="8"><path d="M1,5 L4,8 L11,1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </span>
              <span>{{ 'register.terms' | t }}</span>
            </label>

            @if (formError()) {
              <div class="alert">{{ formError() }}</div>
            }

            <button type="submit" class="btn btn-filled reg__submit" [disabled]="loading()">
              @if (loading()) { {{ 'register.btn.submitting' | t }} } @else { {{ 'register.btn.submit' | t }} → }
            </button>

            <p class="reg__alt">
              {{ 'register.alt.q' | t }}
              <a routerLink="/login">{{ 'register.alt.a' | t }}</a>
            </p>
          </form>
        </div>
      </div>

      <aside class="reg__art" aria-hidden="true">
        <div class="reg__art-quote">
          <span class="eyebrow">{{ 'register.ritual' | t }}</span>
          <p>{{ 'register.ritualQuote' | t }}</p>
          <span class="reg__art-attr">{{ 'register.ritualAttr' | t }}</span>
        </div>
        <div class="reg__leaves">
          <app-botanical-illustration name="rose" size="200"></app-botanical-illustration>
          <app-botanical-illustration name="hosta" size="180"></app-botanical-illustration>
          <app-botanical-illustration name="foxglove" size="200"></app-botanical-illustration>
        </div>
      </aside>
    </section>
  `,
  styles: [`
    :host { display: block; }

    .reg {
      display: grid;
      grid-template-columns: 1fr 1.05fr;
      min-height: calc(100vh - 80px);
    }

    .reg__form-wrap {
      display: grid;
      place-items: center;
      padding: 48px 24px;
      background: var(--paper);
    }
    .reg__form { width: 100%; max-width: 460px; }
    .reg__back {
      font-size: 0.78rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--moss-soft);
      display: inline-block;
      margin-bottom: 48px;
    }
    .reg__back:hover { color: var(--moss-deep); }
    .reg__title {
      font-size: clamp(2.2rem, 4vw, 3.2rem);
      line-height: 1.05;
      margin: 18px 0 16px;
    }
    .reg__title em { color: var(--terracotta); font-style: italic; font-weight: 300; }
    .reg__sub {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.05rem;
      color: var(--ink-fade);
      margin-bottom: 32px;
    }

    .field { margin-bottom: 20px; }
    .field__label-row { display: flex; justify-content: space-between; align-items: baseline; }
    .field label {
      display: block;
      font-size: 0.72rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--moss-deep);
      margin-bottom: 8px;
    }
    .field input {
      width: 100%;
      padding: 14px 0;
      background: transparent;
      border: none;
      border-bottom: 1px solid var(--moss-soft);
      font-family: var(--font-body);
      font-size: 1rem;
      color: var(--ink);
      outline: none;
      transition: border-color var(--dur-quick) var(--ease-organic);
    }
    .field input::placeholder { color: var(--ink-fade); opacity: 0.55; }
    .field input:focus { border-bottom-color: var(--moss-deep); border-bottom-width: 1.5px; }
    .field--error input { border-bottom-color: var(--terracotta); }
    .field__msg {
      display: block;
      margin-top: 6px;
      font-size: 0.78rem;
      color: var(--terracotta);
      font-style: italic;
      font-family: var(--font-display);
    }

    .strength {
      font-size: 0.72rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--ink-fade);
    }
    .strength[data-level='2'] { color: var(--ochre); }
    .strength[data-level='3'] { color: var(--leaf); }
    .strength[data-level='4'] { color: var(--moss-deep); }

    .strength-bar {
      height: 2px;
      background: rgba(45, 74, 50, 0.1);
      margin-top: 8px;
      overflow: hidden;
    }
    .strength-bar span {
      display: block;
      height: 100%;
      background: var(--moss-deep);
      width: 0%;
      transition: width var(--dur-mid) var(--ease-organic);
    }

    .check { display: flex; align-items: flex-start; gap: 10px; cursor: pointer; user-select: none; font-size: 0.9rem; color: var(--ink-soft); }
    .check input { display: none; }
    .check__box {
      width: 18px; height: 18px; flex-shrink: 0;
      border: 1px solid var(--moss-soft);
      display: grid; place-items: center;
      color: transparent;
      margin-top: 2px;
      transition: background var(--dur-quick), color var(--dur-quick);
    }
    .check input:checked + .check__box { background: var(--moss-deep); border-color: var(--moss-deep); color: var(--cream); }
    .check--block { margin: 16px 0 24px; }
    .check a { color: var(--moss-deep); text-decoration: underline; text-underline-offset: 2px; }

    .alert {
      padding: 14px 16px;
      background: rgba(184, 89, 58, 0.08);
      border-left: 2px solid var(--terracotta);
      color: var(--terracotta);
      font-family: var(--font-display);
      font-style: italic;
      margin-bottom: 16px;
    }

    .reg__submit {
      width: 100%;
      justify-content: center;
      padding: 18px;
      font-size: 0.85rem;
      letter-spacing: 0.28em;
    }
    .reg__alt {
      margin-top: 24px;
      text-align: center;
      font-size: 0.95rem;
      color: var(--ink-soft);
    }
    .reg__alt a {
      color: var(--moss-deep);
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.05rem;
      margin-left: 6px;
    }

    /* Art panel */
    .reg__art {
      position: relative;
      background: linear-gradient(160deg, var(--cream-warm) 0%, var(--cream-deep) 100%);
      overflow: hidden;
      display: grid;
      place-items: center;
      padding: 48px;
    }
    .reg__art::before {
      content: '';
      position: absolute;
      inset: 32px;
      border: 1px dashed rgba(45, 74, 50, 0.25);
    }
    .reg__art-quote {
      position: relative;
      z-index: 2;
      text-align: center;
      max-width: 480px;
      color: var(--moss-deep);
    }
    .reg__art-quote .eyebrow { color: var(--moss-soft); margin-bottom: 24px; display: block; }
    .reg__art-quote p {
      font-family: var(--font-display);
      font-style: italic;
      font-size: clamp(1.5rem, 2.4vw, 2.4rem);
      line-height: 1.3;
      margin-bottom: 16px;
    }
    .reg__art-attr {
      font-size: 0.78rem;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: var(--moss-soft);
    }

    .reg__leaves {
      position: absolute; inset: 0;
      pointer-events: none;
    }
    .reg__leaves > * {
      position: absolute;
      color: var(--moss-deep);
      opacity: 0.18;
    }
    .reg__leaves > *:nth-child(1) { top: 8%; left: 6%; transform: rotate(-15deg); }
    .reg__leaves > *:nth-child(2) { bottom: 5%; right: 4%; transform: rotate(12deg); }
    .reg__leaves > *:nth-child(3) { bottom: 10%; left: 10%; transform: rotate(20deg); opacity: 0.14; }

    @media (max-width: 880px) {
      .reg { grid-template-columns: 1fr; }
      .reg__art { min-height: 240px; padding: 32px; }
      .reg__art-quote p { font-size: 1.4rem; }
      .reg__leaves > *:nth-child(2), .reg__leaves > *:nth-child(3) { display: none; }
    }
  `],
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private tr = inject(TranslateService);

  loading = signal(false);
  formError = signal<string | null>(null);

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    username: ['', [Validators.required, Validators.minLength(3), Validators.pattern(/^[A-Za-z0-9_.-]+$/)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    acceptedTerms: [false, [Validators.requiredTrue]],
  });

  /** Password strength: 0–4. */
  strength = computed(() => {
    const p = this.form.controls.password.value ?? '';
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p) && /[a-z]/.test(p)) s++;
    if (/\d/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  });
  strengthPct = computed(() => this.strength() * 25);
  strengthLabel = computed(() => {
    this.tr.locale();
    const keys = ['', 'register.strength.weak', 'register.strength.fair', 'register.strength.good', 'register.strength.strong'];
    const k = keys[this.strength()];
    return k ? this.tr.t(k) : '';
  });

  hasError(field: 'name' | 'username' | 'email' | 'password'): boolean {
    const c = this.form.controls[field];
    return c.invalid && (c.dirty || c.touched);
  }

  errorFor(field: 'name' | 'username' | 'email' | 'password'): string {
    this.tr.locale();
    const c = this.form.controls[field];
    if (!c.errors) return '';
    if (c.errors['required']) return this.tr.t('register.field.required');
    if (c.errors['email']) return this.tr.t('register.field.emailUnusual');
    if (c.errors['pattern']) return this.tr.t('register.field.usernamePattern');
    if (c.errors['minlength']) {
      const min = c.errors['minlength'].requiredLength;
      return this.tr.t('register.field.minLength', { n: min });
    }
    return '';
  }

  submit() {
    // --- TEMP debug: uncomment console.logs to see why submit might bail ---
    console.log('[Register] click — form value:', this.form.getRawValue());
    console.log('[Register] form valid?', this.form.valid);
    console.log('[Register] per-control errors:', {
      name: this.form.controls.name.errors,
      username: this.form.controls.username.errors,
      email: this.form.controls.email.errors,
      password: this.form.controls.password.errors,
      acceptedTerms: this.form.controls.acceptedTerms.errors,
    });

    this.formError.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      // Surface a specific message instead of silently bailing
      if (this.form.controls.name.invalid) {
        this.formError.set(this.tr.t('register.field.required'));
      } else if (this.form.controls.username.invalid) {
        this.formError.set(this.form.controls.username.errors?.['pattern']
          ? this.tr.t('register.field.usernamePattern')
          : this.tr.t('register.field.required'));
      } else if (this.form.controls.email.invalid) {
        this.formError.set(this.tr.t('register.field.emailUnusual'));
      } else if (this.form.controls.password.invalid) {
        this.formError.set(this.tr.t('register.field.minLength', { n: 8 }));
      } else if (!this.form.controls.acceptedTerms.value) {
        this.formError.set(this.tr.t('register.error.terms'));
      }
      return;
    }
    this.loading.set(true);
    console.log('[Register] calling auth.register()…');
    this.auth.register(this.form.getRawValue()).subscribe({
      next: (res) => {
        console.log('[Register] success:', res);
        this.auth.persistSession(res);
        this.router.navigateByUrl('/dashboard');
      },
      error: (err: Error) => {
        console.error('[Register] error:', err);
        this.loading.set(false);
        this.formError.set(err.message);
      },
    });
  }
}
