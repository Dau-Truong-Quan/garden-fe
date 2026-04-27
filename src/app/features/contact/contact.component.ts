import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BotanicalIllustrationComponent } from '../../shared/components/botanical-illustration.component';
import { TranslateService } from '../../core/services/translate.service';
import { TPipe } from '../../shared/pipes/t.pipe';

type Topic = 'general' | 'cuttings' | 'visit' | 'press' | 'cooking' | 'delivery' | 'workshop' | 'consulting' | 'other';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, BotanicalIllustrationComponent, TPipe],
  template: `
    <article class="contact-page">
      <div class="container">
        <div class="contact-grid">

          <!-- LEFT — letter pad -->
          <section class="letter-side">
            <p class="eyebrow">{{ 'contact.eyebrow' | t }}</p>
            <h1 class="title">{{ 'contact.title.l' | t }} <em>{{ 'contact.title.r' | t }}</em>.</h1>
            <p class="lead">{{ 'contact.lead' | t }}</p>

            <div class="rule"></div>

            @if (sent()) {
              <div class="thank-you" role="status">
                <div class="ty-art"><app-botanical-illustration name="rose" /></div>
                <p class="eyebrow centered">{{ 'contact.sent.eyebrow' | t }}</p>
                <h2>{{ 'contact.sent.title.l' | t }} <em>{{ 'contact.sent.title.r' | t }}</em></h2>
                <p class="ty-msg">{{ 'contact.sent.body' | t }}</p>
                <p class="handwritten">{{ 'contact.sent.signature' | t }}</p>
                <button class="btn" (click)="reset()">{{ 'contact.sent.again' | t }}</button>
              </div>
            } @else {
              <form
                class="letter-form"
                [formGroup]="form"
                (ngSubmit)="submit()"
                novalidate
              >
                <!-- topic chips -->
                <div class="field">
                  <label class="label">{{ 'contact.field.topic' | t }}</label>
                  <div class="chip-row">
                    @for (t of topics; track t) {
                      <button
                        type="button"
                        class="chip"
                        [class.active]="form.value.topic === t"
                        (click)="selectTopic(t)"
                      >{{ ('contact.topic.' + t) | t }}</button>
                    }
                  </div>
                </div>

                <div class="row two">
                  <div class="field">
                    <label for="name" class="label">{{ 'contact.field.name' | t }}</label>
                    <input
                      id="name"
                      type="text"
                      formControlName="name"
                      autocomplete="name"
                      [placeholder]="'contact.field.name.placeholder' | t"
                      [class.error]="hasError('name')"
                    />
                    @if (hasError('name')) {
                      <p class="hint err">{{ 'contact.field.name.error' | t }}</p>
                    }
                  </div>

                  <div class="field">
                    <label for="email" class="label">{{ 'contact.field.email' | t }}</label>
                    <input
                      id="email"
                      type="email"
                      formControlName="email"
                      autocomplete="email"
                      [placeholder]="'contact.field.email.placeholder' | t"
                      [class.error]="hasError('email')"
                    />
                    @if (hasError('email')) {
                      <p class="hint err">{{ 'contact.field.email.error' | t }}</p>
                    }
                  </div>
                </div>

                <div class="field">
                  <label for="subject" class="label">{{ 'contact.field.subject' | t }} <span class="opt">{{ 'common.optional' | t }}</span></label>
                  <input
                    id="subject"
                    type="text"
                    formControlName="subject"
                    [placeholder]="'contact.field.subject.placeholder' | t"
                  />
                </div>

                <div class="field">
                  <label for="message" class="label">{{ 'contact.field.message' | t }}</label>
                  <textarea
                    id="message"
                    formControlName="message"
                    rows="8"
                    [placeholder]="'contact.field.message.placeholder' | t"
                    [class.error]="hasError('message')"
                  ></textarea>
                  <div class="textarea-meta">
                    <span class="char-count" [class.warn]="charCount() > 1800">
                      {{ charCount() }} / 2000
                    </span>
                    @if (hasError('message')) {
                      <span class="hint err">{{ 'contact.field.message.error' | t }}</span>
                    }
                  </div>
                </div>

                <div class="field check-field">
                  <label class="check">
                    <input type="checkbox" formControlName="newsletter" />
                    <span class="box">
                      <svg viewBox="0 0 16 16" width="10" height="10">
                        <path d="M3 8 L7 12 L13 4" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </span>
                    <span>{{ 'contact.field.newsletter' | t }}</span>
                  </label>
                </div>

                @if (formError()) {
                  <div class="form-error" role="alert">{{ formError() }}</div>
                }

                <div class="actions">
                  <button
                    type="submit"
                    class="btn btn-filled send-btn"
                    [disabled]="sending()"
                  >
                    @if (sending()) {
                      <span class="spinner"></span>
                      {{ 'common.sending' | t }}
                    } @else {
                      {{ 'contact.btn.send' | t }}
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M5 12h14M13 5l7 7-7 7"/>
                      </svg>
                    }
                  </button>
                  <button type="button" class="btn-ghost" (click)="resetForm()">{{ 'contact.btn.clear' | t }}</button>
                </div>
              </form>
            }
          </section>

          <!-- RIGHT — info column -->
          <aside class="info-side">
            <div class="info-card">
              <div class="card-art">
                <app-botanical-illustration name="lavender" />
              </div>
              <p class="eyebrow">{{ 'contact.info.where.eyebrow' | t }}</p>
              <h3>{{ 'contact.info.where.title' | t }}</h3>
              <p class="info-text" [innerHTML]="whereBody()"></p>
            </div>

            <div class="info-card">
              <p class="eyebrow">{{ 'contact.info.lines.eyebrow' | t }}</p>
              <ul class="contact-list">
                <li>
                  <span class="label-row">{{ 'contact.info.lines.email' | t }}</span>
                  <a href="mailto:hello@verdant.garden">hello&#64;verdant.garden</a>
                </li>
                <li>
                  <span class="label-row">{{ 'contact.info.lines.press' | t }}</span>
                  <a href="mailto:press@verdant.garden">press&#64;verdant.garden</a>
                </li>
                <li>
                  <span class="label-row">{{ 'contact.info.lines.substack' | t }}</span>
                  <a href="#" (click)="$event.preventDefault()">verdant.substack.com</a>
                </li>
                <li>
                  <span class="label-row">{{ 'contact.info.lines.instagram' | t }}</span>
                  <a href="#" (click)="$event.preventDefault()">&#64;verdant.journal</a>
                </li>
              </ul>
            </div>

            <div class="info-card hours">
              <p class="eyebrow">{{ 'contact.info.hours.eyebrow' | t }}</p>
              <dl>
                <div><dt>{{ 'contact.info.hours.weekdays' | t }}</dt><dd>{{ 'contact.info.hours.weekdays.value' | t }}</dd></div>
                <div><dt>{{ 'contact.info.hours.saturdays' | t }}</dt><dd>{{ 'contact.info.hours.saturdays.value' | t }}</dd></div>
                <div><dt>{{ 'contact.info.hours.sundays' | t }}</dt><dd>{{ 'contact.info.hours.sundays.value' | t }}</dd></div>
              </dl>
              <p class="handwritten">{{ 'contact.sent.signature' | t }}</p>
            </div>
          </aside>
        </div>
      </div>
    </article>
  `,
  styles: [`
    .contact-page { padding: var(--s-7) 0 var(--s-9); min-height: 90vh; }

    .contact-grid {
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      gap: var(--s-7);
      align-items: start;
    }

    /* LETTER SIDE */
    .letter-side .title {
      font-family: var(--font-display);
      font-size: clamp(2.6rem, 5vw, 4.2rem);
      font-weight: 400;
      color: var(--moss-deep);
      letter-spacing: -0.01em;
      margin: var(--s-2) 0 var(--s-3);
      line-height: 1.05;
    }
    .letter-side .title em { color: var(--terracotta); font-style: italic; }
    .letter-side .lead {
      font-family: var(--font-display);
      font-size: 1.2rem;
      line-height: 1.65;
      color: var(--ink-soft);
      margin: 0;
      max-width: 52ch;
    }
    .rule {
      width: 60px; height: 1px;
      background: var(--moss-soft);
      margin: var(--s-5) 0;
    }

    /* FORM */
    .letter-form {
      background: var(--cream);
      padding: var(--s-6);
      border: 1px solid var(--cream-deep);
      box-shadow: 0 30px 60px -30px rgba(28,24,20,0.15);
    }
    .field { margin-bottom: var(--s-4); }
    .label {
      display: block;
      font-family: var(--font-body);
      font-size: 0.8rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--moss-soft);
      margin-bottom: 10px;
    }
    .opt { text-transform: none; letter-spacing: 0; color: var(--ink-fade); font-style: italic; }

    .chip-row { display: flex; flex-wrap: wrap; gap: var(--s-2); }
    .chip {
      font-family: var(--font-body);
      font-size: 0.78rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 8px 16px;
      border: 1px solid var(--moss-soft);
      background: transparent;
      color: var(--moss-soft);
      border-radius: 999px;
      cursor: pointer;
      transition: all var(--dur-quick) var(--ease-organic);
    }
    .chip:hover { border-color: var(--moss-deep); color: var(--moss-deep); }
    .chip.active { background: var(--moss-deep); color: var(--cream); border-color: var(--moss-deep); }

    .row.two {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--s-4);
    }

    input[type='text'],
    input[type='email'],
    textarea {
      width: 100%;
      font-family: var(--font-display);
      font-size: 1.1rem;
      color: var(--ink);
      background: transparent;
      border: none;
      border-bottom: 1px solid var(--cream-deep);
      padding: 10px 0;
      transition: border-color var(--dur-quick) var(--ease-organic);
      outline: none;
    }
    textarea {
      resize: vertical;
      min-height: 180px;
      line-height: 1.6;
    }
    input:focus, textarea:focus {
      border-bottom-color: var(--moss-deep);
      border-bottom-width: 2px;
    }
    input.error, textarea.error {
      border-bottom-color: var(--terracotta);
    }
    ::placeholder { color: var(--ink-fade); font-style: italic; opacity: 0.7; }

    .textarea-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 6px;
      font-size: 0.78rem;
      color: var(--ink-fade);
    }
    .char-count.warn { color: var(--terracotta); }

    .hint { font-size: 0.78rem; margin: 6px 0 0; color: var(--ink-fade); }
    .hint.err { color: var(--terracotta); }

    /* checkbox */
    .check-field { margin-top: var(--s-3); }
    .check {
      display: flex;
      align-items: flex-start;
      gap: var(--s-2);
      cursor: pointer;
      font-family: var(--font-display);
      font-size: 1.05rem;
      color: var(--ink-soft);
      line-height: 1.5;
    }
    .check input { position: absolute; opacity: 0; pointer-events: none; }
    .check .box {
      width: 18px; height: 18px;
      border: 1px solid var(--moss-soft);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 4px;
      color: var(--cream);
      transition: all var(--dur-quick) var(--ease-organic);
    }
    .check .box svg { opacity: 0; transition: opacity var(--dur-quick) var(--ease-organic); }
    .check input:checked + .box {
      background: var(--moss-deep);
      border-color: var(--moss-deep);
    }
    .check input:checked + .box svg { opacity: 1; }

    .form-error {
      margin: var(--s-3) 0;
      padding: var(--s-2) var(--s-3);
      background: rgba(184,89,58,0.08);
      border-left: 3px solid var(--terracotta);
      color: var(--terracotta);
      font-size: 0.95rem;
    }

    .actions {
      display: flex;
      align-items: center;
      gap: var(--s-3);
      margin-top: var(--s-5);
      flex-wrap: wrap;
    }
    .send-btn {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-height: 44px;
    }
    .send-btn:disabled { opacity: 0.7; cursor: not-allowed; }
    .btn-ghost {
      font-family: var(--font-body);
      font-size: 0.8rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--ink-fade);
      background: transparent;
      border: none;
      cursor: pointer;
      transition: color var(--dur-quick) var(--ease-organic);
    }
    .btn-ghost:hover { color: var(--moss-deep); }

    .spinner {
      width: 14px; height: 14px;
      border: 2px solid currentColor;
      border-top-color: transparent;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      display: inline-block;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    /* THANK YOU */
    .thank-you {
      text-align: center;
      padding: var(--s-7) var(--s-4);
      background: var(--cream);
      border: 1px solid var(--cream-deep);
      animation: fadeIn 600ms var(--ease-organic);
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(12px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .ty-art {
      width: 90px; height: 110px;
      margin: 0 auto var(--s-3);
      color: var(--terracotta);
    }
    .eyebrow.centered { display: block; }
    .thank-you h2 {
      font-family: var(--font-display);
      font-size: 2.4rem;
      font-weight: 400;
      color: var(--moss-deep);
      margin: var(--s-2) 0 var(--s-3);
    }
    .thank-you h2 em { color: var(--terracotta); font-style: italic; }
    .ty-msg {
      font-family: var(--font-display);
      font-size: 1.15rem;
      line-height: 1.65;
      color: var(--ink-soft);
      max-width: 44ch;
      margin: 0 auto var(--s-3);
    }
    .thank-you .handwritten {
      font-family: var(--font-hand);
      font-size: 1.8rem;
      color: var(--moss-soft);
      margin: 0 0 var(--s-5);
    }

    /* INFO SIDE */
    .info-side { display: flex; flex-direction: column; gap: var(--s-3); position: sticky; top: 100px; }
    .info-card {
      background: var(--paper);
      border: 1px solid var(--cream-deep);
      padding: var(--s-4);
      position: relative;
    }
    .info-card.hours { background: var(--moss-deep); color: var(--cream); border-color: var(--moss-deep); }
    .info-card.hours .eyebrow { color: var(--moss-pale); }
    .info-card.hours .handwritten { color: var(--cream); margin: var(--s-2) 0 0; font-size: 1.4rem; }

    .card-art {
      width: 60px; height: 72px;
      color: var(--moss-soft);
      margin-bottom: var(--s-2);
    }
    .info-card h3 {
      font-family: var(--font-display);
      font-size: 1.6rem;
      font-weight: 500;
      color: var(--moss-deep);
      margin: var(--s-1) 0 var(--s-2);
    }
    .info-text {
      font-family: var(--font-display);
      font-size: 1.05rem;
      line-height: 1.55;
      color: var(--ink-soft);
      margin: 0;
    }

    .contact-list { list-style: none; padding: 0; margin: 0; }
    .contact-list li {
      display: flex;
      justify-content: space-between;
      gap: var(--s-3);
      padding: 10px 0;
      border-bottom: 1px dashed var(--cream-deep);
      font-family: var(--font-display);
      font-size: 1.05rem;
    }
    .contact-list li:last-child { border-bottom: none; }
    .label-row {
      font-family: var(--font-body);
      font-size: 0.7rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--moss-soft);
    }
    .contact-list a {
      color: var(--moss-deep);
      text-decoration: none;
      border-bottom: 1px solid transparent;
      transition: border-color var(--dur-quick);
    }
    .contact-list a:hover { border-color: var(--terracotta); color: var(--terracotta); }

    .info-card.hours dl { margin: var(--s-2) 0 0; }
    .info-card.hours dl > div {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      border-bottom: 1px solid var(--moss-mid);
      font-family: var(--font-display);
      font-size: 1.05rem;
    }
    .info-card.hours dl > div:last-child { border-bottom: none; }
    .info-card.hours dt { color: var(--moss-pale); }
    .info-card.hours dd { margin: 0; color: var(--cream); font-style: italic; }

    @media (max-width: 880px) {
      .contact-grid { grid-template-columns: 1fr; }
      .info-side { position: static; }
      .row.two { grid-template-columns: 1fr; }
      .letter-form { padding: var(--s-4); }
    }
  `]
})
export class ContactComponent {
  private tr = inject(TranslateService);

  topics: Topic[] = ['general', 'cuttings', 'visit', 'press', 'cooking', 'delivery', 'workshop', 'consulting', 'other'];

  form;
  sending = signal(false);
  sent = signal(false);
  formError = signal<string | null>(null);

  constructor(private fb: FormBuilder) {
    this.form = this.fb.nonNullable.group({
      topic: ['general' as Topic, Validators.required],
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]],
      subject: [''],
      message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]],
      newsletter: [false]
    });
  }

  selectTopic(t: Topic) {
    this.form.patchValue({ topic: t });
  }

  charCount() {
    return (this.form.value.message || '').length;
  }

  hasError(field: string): boolean {
    const c = this.form.get(field);
    return !!c && c.invalid && (c.dirty || c.touched);
  }

  whereBody(): string {
    this.tr.locale();
    return this.tr.t('contact.info.where.body').replace(/\n/g, '<br>');
  }

  submit() {
    this.formError.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.formError.set(this.tr.t('contact.error.invalid'));
      return;
    }
    this.sending.set(true);
    // simulated send
    setTimeout(() => {
      this.sending.set(false);
      this.sent.set(true);
    }, 1100);
  }

  resetForm() {
    this.form.reset({ topic: 'general', name: '', email: '', subject: '', message: '', newsletter: false });
    this.formError.set(null);
  }

  reset() {
    this.sent.set(false);
    this.resetForm();
  }
}
