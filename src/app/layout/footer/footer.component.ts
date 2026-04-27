import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TPipe } from '../../shared/pipes/t.pipe';
import { TranslateService } from '../../core/services/translate.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, TPipe],
  template: `
    <footer class="ft">
      <div class="ft__inner">
        <div class="ft__col ft__col--brand">
          <h3 class="ft__title">Verdant</h3>
          <p class="ft__tag" [innerHTML]="footerTag()"></p>
          <p class="ft__loc">{{ 'footer.location' | t }}</p>
        </div>

        <div class="ft__col">
          <span class="eyebrow">{{ 'footer.col.wander' | t }}</span>
          <a routerLink="/plants">{{ 'nav.plants' | t }}</a>
          <a routerLink="/gallery">{{ 'nav.gallery' | t }}</a>
          <a routerLink="/journal">{{ 'nav.journal' | t }}</a>
        </div>

        <div class="ft__col">
          <span class="eyebrow">{{ 'footer.col.listen' | t }}</span>
          <a routerLink="/about">{{ 'nav.about' | t }}</a>
          <a routerLink="/contact">{{ 'nav.contact' | t }}</a>
          <a routerLink="/register">{{ 'footer.subscribe' | t }}</a>
        </div>

        <div class="ft__col ft__col--season">
          <span class="eyebrow">{{ 'footer.col.season' | t }}</span>
          <p class="ft__season">{{ 'footer.season.list' | t }}</p>
          <p class="ft__handwritten">{{ 'footer.season.tail' | t }}</p>
        </div>
      </div>

      <div class="ft__base">
        <span>{{ 'footer.copyright' | t : { year: year } }}</span>
        <span class="ft__quote">{{ 'footer.quote' | t }}</span>
      </div>
    </footer>
  `,
  styles: [`
    .ft {
      position: relative;
      background: var(--moss-deep);
      color: var(--cream);
      padding: 96px 24px 32px;
      margin-top: 96px;
      z-index: 2;
    }
    .ft::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--moss-soft), transparent);
    }
    .ft__inner {
      max-width: var(--max-w);
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
      gap: 64px;
      padding-bottom: 64px;
      border-bottom: 1px solid rgba(245, 239, 226, 0.12);
    }
    .ft__col { display: flex; flex-direction: column; gap: 12px; }
    .ft__col a {
      color: var(--cream);
      opacity: 0.78;
      transition: opacity var(--dur-quick) var(--ease-organic);
      font-size: 0.95rem;
    }
    .ft__col a:hover { opacity: 1; text-decoration: underline; text-underline-offset: 4px; }
    .ft__title {
      font-size: 2.4rem;
      color: var(--cream);
      font-weight: 300;
      letter-spacing: 0.01em;
    }
    .ft__tag {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.15rem;
      line-height: 1.4;
      color: var(--cream-warm);
    }
    .ft__loc {
      font-size: 0.78rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--moss-pale);
    }
    .ft__col .eyebrow { color: var(--moss-pale); margin-bottom: 4px; }
    .ft__season {
      font-family: var(--font-display);
      font-size: 1.1rem;
      line-height: 1.4;
    }
    .ft__handwritten {
      font-family: var(--font-hand);
      font-size: 1.4rem;
      color: var(--moss-pale);
    }
    .ft__base {
      max-width: var(--max-w);
      margin: 32px auto 0;
      display: flex;
      justify-content: space-between;
      gap: 24px;
      flex-wrap: wrap;
      font-size: 0.78rem;
      color: var(--moss-pale);
      letter-spacing: 0.05em;
    }
    .ft__quote {
      font-family: var(--font-display);
      font-style: italic;
      letter-spacing: 0;
    }
    @media (max-width: 880px) {
      .ft__inner { grid-template-columns: 1fr 1fr; gap: 40px; }
    }
    @media (max-width: 520px) {
      .ft__inner { grid-template-columns: 1fr; }
    }
  `],
})
export class FooterComponent {
  private tr = inject(TranslateService);
  year = new Date().getFullYear();

  footerTag(): string {
    return this.tr.t('footer.tag').replace(/\n/g, '<br>');
  }
}
