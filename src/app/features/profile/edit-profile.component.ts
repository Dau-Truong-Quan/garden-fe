import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../core/services/auth.service';
import { ProfileService, CustomerProfile } from '../../core/services/profile.service';

const GENDERS = ['MALE', 'FEMALE', 'OTHER'] as const;

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <section class="profile">
      <div class="profile__wrap">
        <a routerLink="/dashboard" class="profile__back">← Back to your garden</a>
        <span class="eyebrow">Account</span>
        <h1 class="profile__title">Edit <em>profile</em></h1>
        <p class="profile__sub">Update your name, contact details, and avatar. Changes save to your account.</p>

        @if (loadError()) {
          <div class="alert">{{ loadError() }}</div>
        }

        <div class="profile__grid">
          <!-- Avatar column -->
          <aside class="avatar-card">
            <div class="avatar-frame">
              @if (avatarPreview(); as src) {
                <img [src]="src" alt="Avatar preview" />
              } @else {
                <span class="avatar-initial">{{ initial() }}</span>
              }
            </div>

            <div class="avatar-actions">
              <label class="btn btn-filled small">
                {{ uploading() ? 'Uploading…' : 'Choose photo' }}
                <input
                  type="file"
                  accept="image/*"
                  (change)="onFilePicked($event)"
                  [disabled]="uploading()"
                  hidden
                />
              </label>
              @if (form.value.avatarFileId) {
                <button type="button" class="btn small" (click)="removeAvatar()" [disabled]="uploading()">
                  Remove
                </button>
              }
            </div>
            @if (uploadError()) {
              <small class="hint hint--error">{{ uploadError() }}</small>
            }
            <p class="hint">JPG, PNG, or GIF. Up to ~5 MB.</p>
          </aside>

          <!-- Form column -->
          <form class="profile__form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
            <div class="row">
              <div class="field" [class.field--error]="hasError('fullName')">
                <label for="fullName">Full name</label>
                <input id="fullName" type="text" formControlName="fullName" autocomplete="name" placeholder="Camellia Tran" />
                @if (hasError('fullName')) { <small class="field__msg">Tell us what to call you.</small> }
              </div>
            </div>

            <div class="row row--two">
              <div class="field">
                <label for="email">Email</label>
                <input id="email" type="email" [value]="auth.user()?.email || ''" disabled />
                <small class="hint">Linked to your account — contact support to change.</small>
              </div>
              <div class="field" [class.field--error]="hasError('phone')">
                <label for="phone">Phone</label>
                <input id="phone" type="tel" formControlName="phone" autocomplete="tel" placeholder="+84 901 234 567" />
                @if (hasError('phone')) { <small class="field__msg">Use up to 20 characters.</small> }
              </div>
            </div>

            <div class="row row--two">
              <div class="field">
                <label for="dob">Date of birth</label>
                <input id="dob" type="date" formControlName="dateOfBirth" />
              </div>
              <div class="field">
                <label for="gender">Gender</label>
                <select id="gender" formControlName="gender">
                  <option value="">Prefer not to say</option>
                  @for (g of genders; track g) {
                    <option [value]="g">{{ g | titlecase }}</option>
                  }
                </select>
              </div>
            </div>

            <div class="field">
              <label for="address">Address</label>
              <textarea
                id="address"
                rows="3"
                formControlName="address"
                placeholder="Number, street, district, city"
              ></textarea>
            </div>

            @if (formError()) {
              <div class="alert">{{ formError() }}</div>
            }
            @if (success()) {
              <div class="alert alert--ok">Profile saved.</div>
            }

            <div class="actions">
              <a routerLink="/dashboard" class="btn">Cancel</a>
              <button type="submit" class="btn btn-filled" [disabled]="saving() || form.invalid || form.pristine && !avatarChanged()">
                {{ saving() ? 'Saving…' : 'Save changes' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; }
    .profile {
      background: var(--paper);
      padding: 48px 24px var(--s-9);
      min-height: calc(100vh - 80px);
    }
    .profile__wrap { max-width: 1040px; margin: 0 auto; }
    .profile__back {
      font-size: 0.78rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--moss-soft);
      display: inline-block;
      margin-bottom: var(--s-5);
      text-decoration: none;
    }
    .profile__back:hover { color: var(--moss-deep); }
    .eyebrow {
      display: block;
      font-size: 0.72rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--moss-soft);
    }
    .profile__title {
      font-family: var(--font-display);
      font-size: clamp(2.2rem, 4vw, 3.2rem);
      font-weight: 400;
      color: var(--moss-deep);
      letter-spacing: -0.01em;
      margin: 12px 0 8px;
      line-height: 1.05;
    }
    .profile__title em { color: var(--terracotta); font-style: italic; font-weight: 300; }
    .profile__sub {
      font-family: var(--font-display);
      font-style: italic;
      color: var(--ink-fade);
      margin: 0 0 var(--s-5);
    }

    .profile__grid {
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: var(--s-5);
      align-items: start;
    }

    /* AVATAR */
    .avatar-card {
      background: var(--cream);
      border: 1px solid var(--cream-deep);
      padding: var(--s-4);
      text-align: center;
      position: sticky;
      top: 100px;
    }
    .avatar-frame {
      width: 180px; height: 180px;
      margin: 0 auto var(--s-3);
      border-radius: 50%;
      overflow: hidden;
      background: var(--moss-deep);
      color: var(--cream);
      display: grid;
      place-items: center;
      box-shadow: 0 14px 28px -16px rgba(28,24,20,0.18);
    }
    .avatar-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .avatar-initial {
      font-family: var(--font-display);
      font-size: 4rem;
      font-weight: 400;
    }
    .avatar-actions {
      display: flex;
      justify-content: center;
      gap: var(--s-2);
      flex-wrap: wrap;
      margin-bottom: var(--s-2);
    }
    .btn.small { padding: 8px 18px; font-size: 0.74rem; }
    .hint {
      font-size: 0.78rem;
      font-style: italic;
      color: var(--ink-fade);
      margin: 6px 0 0;
    }
    .hint--error { color: var(--terracotta); font-style: normal; }

    /* FORM */
    .profile__form {
      background: var(--cream);
      border: 1px solid var(--cream-deep);
      padding: var(--s-5);
    }
    .row { margin-bottom: var(--s-3); }
    .row--two {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--s-3);
    }
    .field { margin-bottom: var(--s-3); }
    .field label {
      display: block;
      font-size: 0.72rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--moss-deep);
      margin-bottom: 8px;
    }
    .field input,
    .field select,
    .field textarea {
      width: 100%;
      padding: 12px 0;
      background: transparent;
      border: none;
      border-bottom: 1px solid var(--moss-soft);
      font-family: var(--font-body);
      font-size: 1rem;
      color: var(--ink);
      outline: none;
      transition: border-color var(--dur-quick) var(--ease-organic);
    }
    .field textarea {
      resize: vertical;
      min-height: 70px;
      padding: 12px 0;
    }
    .field input:focus,
    .field select:focus,
    .field textarea:focus { border-bottom-color: var(--moss-deep); border-bottom-width: 1.5px; }
    .field input:disabled { color: var(--ink-fade); }
    .field--error input,
    .field--error select,
    .field--error textarea { border-bottom-color: var(--terracotta); }
    .field__msg {
      display: block;
      margin-top: 6px;
      font-size: 0.78rem;
      color: var(--terracotta);
      font-style: italic;
    }

    .alert {
      padding: 12px 14px;
      background: rgba(184, 89, 58, 0.1);
      border-left: 3px solid var(--terracotta);
      color: var(--terracotta);
      font-size: 0.9rem;
      margin: var(--s-3) 0;
    }
    .alert--ok {
      background: rgba(127, 164, 99, 0.12);
      border-left-color: #5d8b48;
      color: #3f6b30;
    }

    .actions {
      display: flex;
      justify-content: flex-end;
      gap: var(--s-2);
      padding-top: var(--s-3);
      border-top: 1px solid var(--cream-deep);
    }

    @media (max-width: 880px) {
      .profile__grid { grid-template-columns: 1fr; }
      .avatar-card { position: static; }
      .row--two { grid-template-columns: 1fr; }
    }
  `]
})
export class EditProfileComponent {
  protected readonly auth = inject(AuthService);
  private readonly profile = inject(ProfileService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  protected readonly genders = GENDERS;

  protected loadError = signal<string | null>(null);
  protected formError = signal<string | null>(null);
  protected uploadError = signal<string | null>(null);
  protected success = signal(false);
  protected saving = signal(false);
  protected uploading = signal(false);

  // Track the avatar that was loaded so we can detect dirty state separately
  // from the form (avatarFileId is set imperatively, not via user typing).
  private readonly initialAvatarFileId = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.maxLength(100)]],
    phone: ['', Validators.maxLength(20)],
    dateOfBirth: [''],
    gender: [''],
    address: [''],
    avatarFileId: [''],
  });

  protected readonly avatarPreview = computed(() => {
    const fileId = this.form.controls.avatarFileId.value;
    if (fileId) return this.profile.resolveAvatarUrl({ avatarFileId: fileId, avatarUrl: null });
    const u = this.auth.user();
    return u?.avatarUrl ?? null;
  });

  protected readonly initial = computed(() => {
    const u = this.auth.user();
    const name = u?.name?.trim() || u?.username || '?';
    return name.charAt(0).toUpperCase();
  });

  constructor() {
    const u = this.auth.user();
    if (!u) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadProfile(u.id);
  }

  private loadProfile(accountId: string): void {
    this.profile.get(accountId).subscribe({
      next: (p) => this.applyProfile(p),
      error: (err: HttpErrorResponse) => {
        if (err.status === 404) {
          // No profile yet — start blank, prefilled from the auth user.
          const u = this.auth.user();
          this.form.patchValue({
            fullName: u?.name ?? '',
          });
          return;
        }
        this.loadError.set('Could not load your profile. Please try again.');
      },
    });
  }

  private applyProfile(p: CustomerProfile): void {
    this.form.patchValue({
      fullName: p.fullName ?? '',
      phone: p.phone ?? '',
      dateOfBirth: p.dateOfBirth ?? '',
      gender: p.gender ?? '',
      address: p.address ?? '',
      avatarFileId: p.avatarFileId ?? '',
    });
    this.initialAvatarFileId.set(p.avatarFileId ?? null);
    this.form.markAsPristine();
  }

  protected hasError(name: string): boolean {
    const ctrl = this.form.get(name);
    return !!ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }

  protected avatarChanged(): boolean {
    return (this.form.controls.avatarFileId.value || null) !== this.initialAvatarFileId();
  }

  protected onFilePicked(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.uploadError.set('Please choose an image file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.uploadError.set('Image is too large (max 5 MB).');
      return;
    }

    this.uploadError.set(null);
    this.uploading.set(true);
    this.profile.uploadAvatar(file).subscribe({
      next: (uploaded) => {
        this.form.controls.avatarFileId.setValue(uploaded.id);
        this.form.controls.avatarFileId.markAsDirty();
        this.uploading.set(false);
      },
      error: () => {
        this.uploadError.set('Upload failed. Please try again.');
        this.uploading.set(false);
      },
    });
  }

  protected removeAvatar(): void {
    this.form.controls.avatarFileId.setValue('');
    this.form.controls.avatarFileId.markAsDirty();
  }

  protected submit(): void {
    this.formError.set(null);
    this.success.set(false);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const u = this.auth.user();
    if (!u) {
      this.router.navigate(['/login']);
      return;
    }

    const v = this.form.getRawValue();
    this.saving.set(true);
    this.profile
      .update(u.id, {
        fullName: v.fullName.trim() || null,
        phone: v.phone.trim() || null,
        dateOfBirth: v.dateOfBirth || null,
        gender: v.gender || null,
        address: v.address.trim() || null,
        avatarFileId: v.avatarFileId || null,
      })
      .subscribe({
        next: (p) => {
          this.saving.set(false);
          this.success.set(true);
          this.applyProfile(p);
        },
        error: (err: HttpErrorResponse) => {
          this.saving.set(false);
          this.formError.set(err.error?.message ?? 'Could not save your profile. Please try again.');
        },
      });
  }
}
