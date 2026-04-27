import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GardenDataService } from '../../core/services/garden-data.service';
import { TranslateService } from '../../core/services/translate.service';
import { ShopCategory, ShopItem } from '../../core/models/plant.model';
import { BotanicalIllustrationComponent } from '../../shared/components/botanical-illustration.component';
import { CommentsLikesComponent } from '../../shared/components/comments-likes.component';
import { TPipe, LocPipe } from '../../shared/pipes/t.pipe';

type Filter = 'all' | ShopCategory;

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule, RouterLink, BotanicalIllustrationComponent, CommentsLikesComponent, TPipe, LocPipe],
  template: `
    <article class="shop-page">
      <!-- HEADER -->
      <header class="page-head container container-reading">
        <p class="eyebrow">{{ 'shop.head.eyebrow' | t : { today: formatToday() } }}</p>
        <h1 class="title">{{ 'shop.head.title.l' | t }} <em>{{ 'shop.head.title.r' | t }}</em></h1>
        <p class="subtitle">{{ 'shop.head.sub' | t }}</p>
        <div class="rule"></div>
        <p class="handwritten how">{{ 'shop.head.how' | t }}</p>
      </header>

      <!-- TODAY'S BAND -->
      @if (todays().length > 0) {
        <section class="todays container">
          <p class="todays__eyebrow">{{ 'shop.todays.eyebrow' | t }}</p>
          <ul class="todays__row">
            @for (item of todays(); track item.id) {
              <li class="todays__chip" [style.--accent]="item.color">
                <span class="todays__dot"></span>
                <a [href]="'#item-' + item.id">{{ item | loc : 'title' }}</a>
              </li>
            }
          </ul>
        </section>
      }

      <!-- FILTERS -->
      <div class="container">
        <div class="filter-row">
          <button class="chip" [class.active]="filter() === 'all'" (click)="filter.set('all')">
            {{ 'shop.filter.all' | t : { n: items.length } }}
          </button>
          @for (c of categories; track c) {
            <button class="chip" [class.active]="filter() === c" (click)="filter.set(c)">
              {{ ('shop.cat.' + c) | t }}
            </button>
          }
        </div>
      </div>

      <!-- ITEMS -->
      <div class="container items">
        @if (filtered().length === 0) {
          <p class="empty handwritten">{{ 'shop.empty' | t }}</p>
        } @else {
          @for (item of filtered(); track item.id; let i = $index) {
            <article
              class="item"
              [id]="'item-' + item.id"
              [attr.data-availability]="item.availability"
              [style.--accent]="item.color"
              [style.transition-delay.ms]="i * 70"
            >
              <div class="item__art">
                <app-botanical-illustration [name]="item.illustration" size="120"></app-botanical-illustration>
              </div>

              <div class="item__main">
                <div class="item__head">
                  <span class="item__cat">{{ ('shop.cat.' + item.category) | t }}</span>
                  <span class="item__avail" [attr.data-state]="item.availability">
                    {{ ('shop.avail.' + item.availability) | t }}
                  </span>
                </div>
                <h2 class="item__title">{{ item | loc : 'title' }}</h2>
                <p class="item__date">{{ 'shop.posted' | t : { date: formatDate(item.postedOn) } }}</p>
                <p class="item__desc">{{ item | loc : 'description' }}</p>

                <div class="item__pricing">
                  <span class="item__price">{{ item.currency }}{{ item.price }}</span>
                  <span class="item__unit">{{ 'shop.per' | t : { unit: (item | loc : 'unit') } }}</span>
                </div>

                <ul class="item__tags" *ngIf="item.tags.length > 0">
                  @for (t of item.tags; track t) {
                    <li>#{{ t }}</li>
                  }
                </ul>

                <details class="item__notes">
                  <summary>
                    <span>{{ 'shop.notes.summary' | t }}</span>
                    <span class="summary-meta">
                      ♥ {{ data.likeCount(item.id) }} · 💬 {{ data.commentCount(item.id) }}
                    </span>
                  </summary>
                  <app-comments-likes [targetId]="item.id" [targetLabel]="item | loc : 'title'" />
                </details>
              </div>
            </article>
          }
        }
      </div>

      <!-- TAIL -->
      <section class="tail container container-reading">
        <div class="rule"></div>
        <p class="tail__lead">
          {{ tailLead() }}
          <a routerLink="/services">{{ 'shop.tail.servicesLink' | t }}</a>
          {{ tailLead2() }}
          <a routerLink="/contact">{{ 'shop.tail.contactLink' | t }}</a>{{ tailLead3() }}
        </p>
      </section>
    </article>
  `,
  styles: [`
    .shop-page {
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
      max-width: 48ch;
      margin: 0 auto;
    }
    .rule {
      width: 60px; height: 1px;
      background: var(--moss-soft);
      margin: var(--s-4) auto;
    }
    .handwritten.how {
      font-family: var(--font-hand);
      font-size: 1.4rem;
      color: var(--bark-soft);
    }

    .todays {
      padding: 0 var(--s-4) var(--s-5);
      text-align: center;
    }
    .todays__eyebrow {
      font-size: 0.7rem;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: var(--ink-fade);
      margin: 0 0 var(--s-3);
    }
    .todays__row {
      list-style: none;
      padding: 0; margin: 0;
      display: flex;
      gap: var(--s-2);
      flex-wrap: wrap;
      justify-content: center;
    }
    .todays__chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px 8px 12px;
      background: var(--cream);
      border: 1px solid var(--cream-deep);
      border-radius: 999px;
      font-family: var(--font-display);
      font-style: italic;
      font-size: 0.95rem;
    }
    .todays__chip a { color: var(--moss-deep); }
    .todays__chip a:hover { color: var(--terracotta); }
    .todays__dot {
      width: 8px; height: 8px;
      border-radius: 50%;
      background: var(--accent, var(--moss-soft));
    }

    .filter-row {
      display: flex;
      gap: var(--s-2);
      flex-wrap: wrap;
      justify-content: center;
      padding: 0 var(--s-3);
      margin-bottom: var(--s-6);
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

    .items {
      padding: 0 var(--s-3);
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
      gap: var(--s-4);
    }

    .item {
      position: relative;
      background: var(--cream);
      border: 1px solid var(--cream-deep);
      padding: var(--s-4);
      display: grid;
      grid-template-columns: 120px 1fr;
      gap: var(--s-4);
      transition: transform var(--dur-mid) var(--ease-organic), box-shadow var(--dur-mid) var(--ease-organic);
    }
    .item::before {
      content: '';
      position: absolute;
      top: 0; left: 0;
      width: 32px; height: 4px;
      background: var(--accent, var(--moss-deep));
    }
    .item:hover { transform: translateY(-3px); box-shadow: 0 18px 36px -20px rgba(45,74,50,0.18); }
    .item[data-availability="sold-out"] { opacity: 0.7; }

    .item__art {
      color: var(--accent, var(--moss-deep));
      align-self: flex-start;
    }
    .item__head {
      display: flex;
      align-items: center;
      gap: var(--s-2);
      flex-wrap: wrap;
      margin-bottom: 6px;
    }
    .item__cat {
      font-size: 0.66rem;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: var(--ink-fade);
    }
    .item__avail {
      font-size: 0.66rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      padding: 3px 10px;
      border-radius: 999px;
    }
    .item__avail[data-state="available"]   { background: rgba(107,142,90,0.18); color: var(--moss-deep); }
    .item__avail[data-state="limited"]     { background: rgba(200,155,58,0.22); color: #6e5520; }
    .item__avail[data-state="sold-out"]    { background: rgba(184,89,58,0.18); color: var(--terracotta); }

    .item__title {
      font-family: var(--font-display);
      font-size: 1.55rem;
      color: var(--moss-deep);
      margin: 0 0 4px;
      line-height: 1.15;
    }
    .item__date {
      font-size: 0.72rem;
      letter-spacing: 0.14em;
      color: var(--ink-fade);
      text-transform: uppercase;
      margin: 0 0 var(--s-2);
    }
    .item__desc {
      font-family: var(--font-display);
      font-size: 1.05rem;
      line-height: 1.55;
      color: var(--ink-soft);
      margin: 0 0 var(--s-3);
    }
    .item__pricing {
      display: flex;
      align-items: baseline;
      gap: 8px;
      margin-bottom: var(--s-2);
    }
    .item__price {
      font-family: var(--font-display);
      font-size: 1.6rem;
      color: var(--terracotta);
      font-weight: 500;
    }
    .item__unit {
      font-size: 0.78rem;
      letter-spacing: 0.1em;
      color: var(--ink-fade);
    }
    .item__tags {
      list-style: none;
      padding: 0; margin: 0 0 var(--s-3);
      display: flex;
      gap: var(--s-2);
      flex-wrap: wrap;
    }
    .item__tags li {
      font-size: 0.72rem;
      color: var(--moss-soft);
      letter-spacing: 0.04em;
    }

    .item__notes {
      margin-top: var(--s-2);
      border-top: 1px dashed var(--cream-deep);
      padding-top: var(--s-3);
    }
    .item__notes summary {
      list-style: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--s-3);
      font-size: 0.74rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--moss-soft);
      padding: 6px 0;
    }
    .item__notes summary::-webkit-details-marker { display: none; }
    .item__notes summary:hover { color: var(--moss-deep); }
    .summary-meta {
      font-family: var(--font-display);
      font-style: italic;
      letter-spacing: 0.02em;
      text-transform: none;
      font-size: 0.95rem;
      color: var(--ink-soft);
    }

    .empty {
      grid-column: 1 / -1;
      text-align: center;
      font-family: var(--font-hand);
      font-size: 1.6rem;
      color: var(--moss-soft);
      padding: var(--s-7) 0;
    }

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
      .items { grid-template-columns: 1fr; }
      .item { grid-template-columns: 80px 1fr; gap: var(--s-3); padding: var(--s-3); }
      .item__art app-botanical-illustration { width: 80px; }
    }
  `],
})
export class ShopComponent {
  protected data = inject(GardenDataService);
  private tr = inject(TranslateService);

  items: ShopItem[] = this.data.getShopItems();
  categories: ShopCategory[] = ['fruit', 'vegetable', 'herb', 'preserve', 'cut-flower', 'seedling'];

  filter = signal<Filter>('all');

  filtered = computed(() => {
    const f = this.filter();
    if (f === 'all') return this.items;
    return this.items.filter(i => i.category === f);
  });

  todays = computed(() => this.data.todaysShopItems());

  formatDate(d: string): string {
    this.tr.locale();
    return this.tr.formatDate(d, { day: 'numeric', month: 'long' });
  }

  formatToday(): string {
    this.tr.locale();
    return this.tr.formatDate(new Date(), { weekday: 'long', day: 'numeric', month: 'long' });
  }

  // Split the tail sentence into three parts around the two embedded links.
  private tailSegments(): [string, string, string] {
    const raw = this.tr.t('shop.tail');
    const [before, rest = ''] = raw.split('{servicesLink}');
    const [middle = '', after = ''] = rest.split('{contactLink}');
    return [before, middle, after];
  }
  tailLead(): string { return this.tailSegments()[0]; }
  tailLead2(): string { return this.tailSegments()[1]; }
  tailLead3(): string { return this.tailSegments()[2]; }
}
