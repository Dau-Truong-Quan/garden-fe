import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GardenDataService } from '../../core/services/garden-data.service';
import { TranslateService } from '../../core/services/translate.service';
import { Service, ServiceCategory } from '../../core/models/plant.model';
import { BotanicalIllustrationComponent } from '../../shared/components/botanical-illustration.component';
import { CommentsLikesComponent } from '../../shared/components/comments-likes.component';
import { TPipe, LocPipe } from '../../shared/pipes/t.pipe';

type Filter = 'all' | ServiceCategory;

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink, BotanicalIllustrationComponent, CommentsLikesComponent, TPipe, LocPipe],
  template: `
    <article class="services-page">
      <!-- HEADER -->
      <header class="page-head container container-reading">
        <p class="eyebrow">{{ 'services.head.eyebrow' | t }}</p>
        <h1 class="title">{{ 'services.head.title.l' | t }} <em>{{ 'services.head.title.r' | t }}</em></h1>
        <p class="subtitle">{{ 'services.head.sub' | t }}</p>
        <div class="rule"></div>
      </header>

      <!-- FILTERS -->
      <div class="container">
        <div class="filter-row">
          <button class="chip" [class.active]="filter() === 'all'" (click)="filter.set('all')">{{ 'services.filter.all' | t }}</button>
          @for (c of categories; track c) {
            <button class="chip" [class.active]="filter() === c" (click)="filter.set(c)">
              {{ ('services.cat.' + c) | t }}
            </button>
          }
        </div>
      </div>

      <!-- SERVICES -->
      <div class="container services">
        @for (svc of filtered(); track svc.id; let i = $index) {
          <article
            class="service"
            [id]="'svc-' + svc.id"
            [style.--accent]="svc.color"
            [class.flip]="i % 2 === 1"
          >
            <div class="service__art" aria-hidden="true">
              <app-botanical-illustration [name]="svc.illustration" size="200"></app-botanical-illustration>
            </div>

            <div class="service__main">
              <span class="service__cat">{{ ('services.cat.' + svc.category) | t }}</span>
              <h2 class="service__title">{{ svc | loc : 'title' }}</h2>
              <p class="service__tagline"><em>{{ svc | loc : 'tagline' }}</em></p>
              <p class="service__desc">{{ svc | loc : 'description' }}</p>

              <ul class="service__highlights">
                @for (h of highlightsFor(svc); track h) {
                  <li>
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                      <path d="M4 12 9 17 20 6"/>
                    </svg>
                    {{ h }}
                  </li>
                }
              </ul>

              <dl class="service__meta">
                <div>
                  <dt>{{ 'services.meta.from' | t }}</dt>
                  <dd class="price">{{ svc.currency }}{{ svc.priceFrom }}</dd>
                </div>
                <div>
                  <dt>{{ 'services.meta.time' | t }}</dt>
                  <dd>{{ svc | loc : 'duration' }}</dd>
                </div>
                @if (svc.serves) {
                  <div>
                    <dt>{{ 'services.meta.for' | t }}</dt>
                    <dd>{{ svc | loc : 'serves' }}</dd>
                  </div>
                }
              </dl>

              <div class="service__cta">
                <a routerLink="/contact" [queryParams]="{ topic: svc.category, ref: svc.id }" class="btn btn-filled">
                  {{ 'services.cta.enquire' | t }}
                </a>
                <button type="button" class="btn-ghost" (click)="toggleNotes(svc.id)">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                    <path d="M12 21s-7.5-4.5-9.5-9.2C1 8.4 3.4 5 6.8 5c1.9 0 3.5 1 4.2 2.5h2C13.7 6 15.3 5 17.2 5 20.6 5 23 8.4 21.5 11.8 19.5 16.5 12 21 12 21z"/>
                  </svg>
                  {{ 'services.likes.summary' | t : { likes: data.likeCount(svc.id), comments: data.commentCount(svc.id) } }}
                </button>
              </div>

              @if (open() === svc.id) {
                <app-comments-likes [targetId]="svc.id" [targetLabel]="svc | loc : 'title'" />
              }
            </div>
          </article>
        }
      </div>

      <!-- TAIL -->
      <section class="tail container container-reading">
        <div class="rule"></div>
        <p class="tail__lead">
          {{ tailBefore() }}
          <a routerLink="/contact">{{ 'services.tail.contactLink' | t }}</a>{{ tailAfter() }}
        </p>
      </section>
    </article>
  `,
  styles: [`
    .services-page {
      padding: var(--s-7) 0 var(--s-8);
      min-height: 90vh;
    }
    .page-head {
      text-align: center;
      padding-bottom: var(--s-5);
    }
    .eyebrow {
      font-size: 0.72rem;
      letter-spacing: 0.32em;
      text-transform: uppercase;
      color: var(--moss-soft);
    }
    .title {
      font-family: var(--font-display);
      font-size: clamp(2.4rem, 5vw, 4rem);
      font-weight: 400;
      color: var(--moss-deep);
      margin: var(--s-2) 0 var(--s-3);
    }
    .title em { color: var(--terracotta); font-style: italic; }
    .subtitle {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.2rem;
      color: var(--ink-soft);
      max-width: 52ch;
      margin: 0 auto;
    }
    .rule {
      width: 60px; height: 1px;
      background: var(--moss-soft);
      margin: var(--s-4) auto;
    }

    .filter-row {
      display: flex;
      gap: var(--s-2);
      flex-wrap: wrap;
      justify-content: center;
      padding: 0 var(--s-3);
      margin-bottom: var(--s-7);
    }
    .chip {
      font-family: var(--font-body);
      font-size: 0.74rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      padding: 8px 18px;
      border: 1px solid var(--moss-soft);
      background: transparent;
      color: var(--moss-soft);
      border-radius: 999px;
      cursor: pointer;
      transition: all var(--dur-quick) var(--ease-organic);
    }
    .chip:hover { border-color: var(--moss-deep); color: var(--moss-deep); }
    .chip.active { background: var(--moss-deep); color: var(--cream); border-color: var(--moss-deep); }

    .services {
      padding: 0 var(--s-3);
      display: flex;
      flex-direction: column;
      gap: var(--s-7);
    }

    .service {
      display: grid;
      grid-template-columns: 200px 1fr;
      gap: var(--s-6);
      align-items: start;
      padding-bottom: var(--s-7);
      border-bottom: 1px dashed var(--cream-deep);
    }
    .service:last-of-type { border-bottom: none; padding-bottom: 0; }

    .service.flip {
      grid-template-columns: 1fr 200px;
    }
    .service.flip .service__art { order: 2; justify-self: end; }
    .service.flip .service__main { order: 1; }

    .service__art {
      color: var(--accent, var(--moss-deep));
      opacity: 0.95;
      padding-top: var(--s-2);
    }

    .service__cat {
      font-size: 0.68rem;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: var(--ink-fade);
    }
    .service__title {
      font-family: var(--font-display);
      font-size: clamp(1.8rem, 3.4vw, 2.6rem);
      color: var(--moss-deep);
      line-height: 1.1;
      margin: 6px 0 var(--s-2);
    }
    .service__tagline {
      font-family: var(--font-display);
      font-size: 1.15rem;
      color: var(--terracotta);
      margin: 0 0 var(--s-3);
    }
    .service__desc {
      font-family: var(--font-display);
      font-size: 1.1rem;
      line-height: 1.65;
      color: var(--ink-soft);
      margin: 0 0 var(--s-4);
      max-width: 60ch;
    }
    .service__highlights {
      list-style: none;
      padding: 0;
      margin: 0 0 var(--s-4);
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: var(--s-2) var(--s-4);
    }
    .service__highlights li {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      font-size: 0.95rem;
      color: var(--ink-soft);
      line-height: 1.4;
    }
    .service__highlights svg {
      color: var(--accent, var(--moss-deep));
      margin-top: 4px;
      flex: none;
    }

    .service__meta {
      display: flex;
      gap: var(--s-5);
      flex-wrap: wrap;
      padding: var(--s-3) 0;
      margin: 0 0 var(--s-4);
      border-top: 1px solid var(--cream-deep);
      border-bottom: 1px solid var(--cream-deep);
    }
    .service__meta dt {
      font-size: 0.66rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--ink-fade);
      margin-bottom: 4px;
    }
    .service__meta dd {
      font-family: var(--font-display);
      font-size: 1.1rem;
      color: var(--moss-deep);
      margin: 0;
    }
    .service__meta dd.price {
      font-size: 1.5rem;
      color: var(--terracotta);
    }

    .service__cta {
      display: flex;
      gap: var(--s-3);
      align-items: center;
      flex-wrap: wrap;
    }

    .btn, .btn-ghost {
      font-family: var(--font-body);
      font-size: 0.78rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      padding: 12px 24px;
      cursor: pointer;
      transition: all var(--dur-quick) var(--ease-organic);
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .btn {
      border: 1px solid var(--moss-deep);
      color: var(--moss-deep);
      background: transparent;
    }
    .btn:hover { background: var(--moss-deep); color: var(--cream); }
    .btn.btn-filled { background: var(--moss-deep); color: var(--cream); }
    .btn.btn-filled:hover { background: var(--moss-mid); }

    .btn-ghost {
      border: none;
      background: transparent;
      color: var(--moss-soft);
      padding: 12px 8px;
    }
    .btn-ghost:hover { color: var(--terracotta); }
    .btn-ghost svg { color: var(--terracotta); }

    .tail {
      padding: var(--s-7) var(--s-3) 0;
      text-align: center;
    }
    .tail .rule { margin-bottom: var(--s-4); }
    .tail__lead {
      font-family: var(--font-display);
      font-size: 1.15rem;
      color: var(--ink-soft);
      line-height: 1.55;
    }
    .tail__lead a {
      color: var(--terracotta);
      border-bottom: 1px solid var(--terracotta);
    }

    @media (max-width: 720px) {
      .service, .service.flip {
        grid-template-columns: 1fr;
        gap: var(--s-3);
      }
      .service.flip .service__art { order: 0; justify-self: start; }
      .service__art { padding-top: 0; }
      .service__meta { gap: var(--s-3); }
    }
  `],
})
export class ServicesComponent {
  protected data = inject(GardenDataService);
  private tr = inject(TranslateService);

  services: Service[] = this.data.getServices();
  categories: ServiceCategory[] = ['cooking', 'delivery', 'workshop', 'consulting'];

  filter = signal<Filter>('all');
  open = signal<string | null>(null);

  filtered = computed(() => {
    const f = this.filter();
    if (f === 'all') return this.services;
    return this.services.filter(s => s.category === f);
  });

  toggleNotes(id: string): void {
    this.open.update(cur => cur === id ? null : id);
  }

  highlightsFor(svc: Service): string[] {
    this.tr.locale();
    if (this.tr.locale() === 'vi' && svc.highlightsVi && svc.highlightsVi.length) {
      return svc.highlightsVi;
    }
    return svc.highlights;
  }

  private tailParts(): [string, string] {
    const raw = this.tr.t('services.tail');
    const [before, after = ''] = raw.split('{contactLink}');
    return [before, after];
  }
  tailBefore(): string { return this.tailParts()[0]; }
  tailAfter(): string { return this.tailParts()[1]; }
}
