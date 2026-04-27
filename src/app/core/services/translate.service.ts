import { Injectable, signal } from '@angular/core';
import { Locale, STRINGS } from '../i18n/strings';

const LOCALE_KEY = 'verdant.locale.v1';

@Injectable({ providedIn: 'root' })
export class TranslateService {
  private _locale = signal<Locale>(this.loadLocale());
  readonly locale = this._locale.asReadonly();

  setLocale(l: Locale): void {
    this._locale.set(l);
    if (typeof localStorage !== 'undefined') {
      try { localStorage.setItem(LOCALE_KEY, l); } catch {}
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = l;
    }
  }

  toggle(): void {
    this.setLocale(this._locale() === 'en' ? 'vi' : 'en');
  }

  t(key: string, params?: Record<string, string | number>): string {
    const dict = STRINGS[this._locale()];
    let value: string = dict[key] ?? STRINGS.en[key] ?? key;
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        value = value.split(`{${k}}`).join(String(v));
      }
    }
    return value;
  }

  /** Returns the locale-suffixed field on an object, falling back to the base field. */
  loc<T extends Record<string, any>>(item: T | null | undefined, field: string): string {
    if (!item) return '';
    if (this._locale() === 'vi') {
      const vi = item[field + 'Vi'];
      if (typeof vi === 'string' && vi.length > 0) return vi;
    }
    return item[field] ?? '';
  }

  /** Locale-aware date formatter. */
  formatDate(d: string | Date, opts?: Intl.DateTimeFormatOptions): string {
    const date = typeof d === 'string' ? new Date(d) : d;
    const tag = this._locale() === 'vi' ? 'vi-VN' : 'en-GB';
    return date.toLocaleDateString(tag, opts ?? { day: 'numeric', month: 'long', year: 'numeric' });
  }

  private loadLocale(): Locale {
    if (typeof localStorage !== 'undefined') {
      try {
        const saved = localStorage.getItem(LOCALE_KEY);
        if (saved === 'en' || saved === 'vi') return saved;
      } catch {}
    }
    if (typeof navigator !== 'undefined') {
      const lang = (navigator.language || '').toLowerCase();
      if (lang.startsWith('vi')) return 'vi';
    }
    return 'en';
  }
}
