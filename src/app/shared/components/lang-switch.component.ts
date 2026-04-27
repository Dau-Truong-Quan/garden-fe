import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateService } from '../../core/services/translate.service';
import { LOCALES, Locale } from '../../core/i18n/strings';
import { TPipe } from '../pipes/t.pipe';

@Component({
  selector: 'app-lang-switch',
  standalone: true,
  imports: [CommonModule, TPipe],
  template: `
    <div class="lang" role="group" [attr.aria-label]="'nav.langSwitch' | t">
      @for (l of locales; track l.code) {
        <button
          type="button"
          class="lang__btn"
          [class.active]="tr.locale() === l.code"
          (click)="set(l.code)"
          [attr.aria-pressed]="tr.locale() === l.code"
          [title]="l.label"
        >
          {{ l.short }}
        </button>
      }
    </div>
  `,
  styles: [`
    :host { display: inline-flex; }
    .lang {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px;
      border: 1px solid rgba(45, 74, 50, 0.2);
      border-radius: 999px;
      background: var(--paper);
    }
    .lang__btn {
      font-family: var(--font-body);
      font-size: 0.66rem;
      letter-spacing: 0.18em;
      font-weight: 500;
      padding: 6px 10px;
      border-radius: 999px;
      color: var(--ink-fade);
      background: transparent;
      cursor: pointer;
      transition: all var(--dur-quick) var(--ease-organic);
      min-width: 32px;
    }
    .lang__btn:hover { color: var(--moss-deep); }
    .lang__btn.active {
      background: var(--moss-deep);
      color: var(--cream);
    }
  `],
})
export class LangSwitchComponent {
  protected tr = inject(TranslateService);
  protected locales = LOCALES;

  set(l: Locale): void {
    this.tr.setLocale(l);
  }
}
