import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GardenDataService } from '../../core/services/garden-data.service';
import { TranslateService } from '../../core/services/translate.service';
import { BotanicalIllustrationComponent } from '../../shared/components/botanical-illustration.component';
import { Plant, PlantCategory } from '../../core/models/plant.model';
import { TPipe, LocPipe } from '../../shared/pipes/t.pipe';

@Component({
  selector: 'app-plants',
  standalone: true,
  imports: [CommonModule, FormsModule, BotanicalIllustrationComponent, TPipe, LocPipe],
  template: `
    <header class="head">
      <div class="container">
        <span class="eyebrow">{{ 'plants.head.eyebrow' | t }}</span>
        <h1>{{ 'plants.head.title.l' | t }} <em>{{ 'plants.head.title.r' | t }}</em></h1>
        <p class="head__sub">{{ 'plants.head.sub' | t }}</p>
      </div>
    </header>

    <section class="ctrl container">
      <div class="search">
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.4"/>
          <path d="M11,11 L14,14" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
        </svg>
        <input type="search" [placeholder]="'plants.search.placeholder' | t" [(ngModel)]="searchTerm" />
      </div>

      <div class="filters">
        <button class="chip" [class.active]="activeCat() === 'all'" (click)="setCat('all')">{{ 'plants.filter.all' | t }} <span>{{ allCount }}</span></button>
        @for (cat of categories; track cat) {
          <button class="chip" [class.active]="activeCat() === cat" (click)="setCat(cat)">
            {{ ('plants.cat.' + cat) | t }} <span>{{ countFor(cat) }}</span>
          </button>
        }
      </div>
    </section>

    <section class="list container">
      @if (filtered().length === 0) {
        <div class="empty">
          <app-botanical-illustration name="fern" size="100"></app-botanical-illustration>
          <p>{{ 'plants.empty' | t }}</p>
        </div>
      } @else {
        <div class="list__grid">
          @for (p of filtered(); track p.id) {
            <article class="row" [style.--accent]="p.color">
              <div class="row__art">
                <app-botanical-illustration [name]="p.illustration" size="100"></app-botanical-illustration>
              </div>
              <div class="row__main">
                <div class="row__head">
                  <span class="row__cat">{{ ('plants.cat.' + p.category) | t }} · {{ p.family }}</span>
                  <h3>{{ p | loc : 'commonName' }}</h3>
                  <p class="row__latin">{{ p.latinName }}</p>
                </div>
                <p class="row__notes">{{ p | loc : 'notes' }}</p>
                <p class="row__story">"{{ p | loc : 'story' }}"</p>
                <div class="row__tags">
                  @for (t of p.tags; track t) { <span class="tag">{{ t }}</span> }
                </div>
              </div>
              <dl class="row__meta">
                <div><dt>{{ 'plants.meta.light' | t }}</dt><dd>{{ ('plants.light.' + p.light) | t }}</dd></div>
                <div><dt>{{ 'plants.meta.water' | t }}</dt><dd>{{ ('plants.water.' + p.water) | t }}</dd></div>
                <div><dt>{{ 'plants.meta.difficulty' | t }}</dt><dd>{{ ('plants.diff.' + p.difficulty) | t }}</dd></div>
                <div><dt>{{ 'plants.meta.height' | t }}</dt><dd>{{ p | loc : 'height' }}</dd></div>
                <div><dt>{{ 'plants.meta.planted' | t }}</dt><dd>{{ formatPlanted(p.plantedOn) }}</dd></div>
              </dl>
            </article>
          }
        </div>
      }
    </section>
  `,
  styles: [`
    :host { display: block; }

    .head {
      padding: 96px 0 48px;
      border-bottom: 1px solid rgba(45, 74, 50, 0.1);
    }
    .head h1 {
      font-size: clamp(3rem, 7vw, 5.6rem);
      margin: 16px 0;
      line-height: 1;
    }
    .head h1 em { color: var(--terracotta); font-style: italic; font-weight: 300; }
    .head__sub {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.2rem;
      color: var(--ink-soft);
      max-width: 580px;
    }

    .ctrl {
      padding: 32px 24px;
      display: grid;
      grid-template-columns: 320px 1fr;
      gap: 32px;
      align-items: center;
    }

    .search {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      border: 1px solid var(--moss-soft);
      background: var(--cream);
      color: var(--moss-deep);
    }
    .search input {
      flex: 1;
      border: none;
      background: transparent;
      outline: none;
      font-family: var(--font-body);
      font-size: 0.95rem;
      color: var(--ink);
    }
    .search input::placeholder { color: var(--ink-fade); }

    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .chip {
      padding: 8px 14px;
      font-size: 0.78rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      border: 1px solid rgba(45, 74, 50, 0.25);
      background: transparent;
      color: var(--ink-soft);
      transition: all var(--dur-quick) var(--ease-organic);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .chip span {
      padding: 1px 6px;
      background: rgba(45, 74, 50, 0.1);
      font-size: 0.66rem;
      letter-spacing: 0.05em;
    }
    .chip:hover { border-color: var(--moss-deep); color: var(--moss-deep); }
    .chip.active {
      background: var(--moss-deep);
      border-color: var(--moss-deep);
      color: var(--cream);
    }
    .chip.active span { background: rgba(245, 239, 226, 0.2); }

    .list { padding: 32px 24px 96px; }
    .list__grid { display: grid; gap: 20px; }

    .row {
      display: grid;
      grid-template-columns: 120px 1fr 220px;
      gap: 32px;
      padding: 32px;
      background: var(--cream);
      border: 1px solid rgba(45, 74, 50, 0.08);
      position: relative;
      transition: transform var(--dur-mid) var(--ease-organic), box-shadow var(--dur-mid) var(--ease-organic);
    }
    .row::before {
      content: '';
      position: absolute;
      left: 0; top: 0; bottom: 0;
      width: 3px;
      background: var(--accent, var(--moss-deep));
    }
    .row:hover { transform: translateX(4px); box-shadow: 0 16px 32px -16px rgba(45, 74, 50, 0.12); }
    .row__art {
      color: var(--accent, var(--moss-deep));
      align-self: center;
    }
    .row__cat {
      font-size: 0.68rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--ink-fade);
    }
    .row h3 {
      font-size: 1.8rem;
      margin: 6px 0 4px;
    }
    .row__latin {
      font-family: var(--font-display);
      font-style: italic;
      color: var(--ink-fade);
      margin-bottom: 14px;
    }
    .row__notes {
      font-size: 0.95rem;
      line-height: 1.55;
      margin-bottom: 12px;
    }
    .row__story {
      font-family: var(--font-display);
      font-style: italic;
      color: var(--ink-soft);
      font-size: 1rem;
      line-height: 1.5;
      padding-left: 16px;
      border-left: 1px solid var(--accent, var(--moss-soft));
      margin-bottom: 16px;
    }
    .row__tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .tag {
      font-size: 0.72rem;
      letter-spacing: 0.1em;
      padding: 2px 10px;
      border: 1px solid rgba(45, 74, 50, 0.2);
      color: var(--moss-soft);
      border-radius: 999px;
    }

    .row__meta {
      align-self: start;
      display: grid;
      gap: 12px;
      padding-left: 24px;
      border-left: 1px dashed rgba(45, 74, 50, 0.18);
    }
    .row__meta > div { display: flex; justify-content: space-between; gap: 12px; }
    .row__meta dt {
      font-size: 0.66rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--ink-fade);
    }
    .row__meta dd {
      font-size: 0.85rem;
      color: var(--moss-deep);
      text-transform: capitalize;
      font-family: var(--font-display);
      font-style: italic;
    }

    .empty {
      text-align: center;
      padding: 96px 24px;
      color: var(--moss-soft);
    }
    .empty p {
      margin-top: 24px;
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.2rem;
    }

    @media (max-width: 880px) {
      .ctrl { grid-template-columns: 1fr; gap: 16px; }
      .row { grid-template-columns: 1fr; gap: 20px; }
      .row__meta { padding-left: 0; padding-top: 16px; border-left: none; border-top: 1px dashed rgba(45, 74, 50, 0.18); }
    }
  `],
})
export class PlantsComponent {
  private data = inject(GardenDataService);
  private tr = inject(TranslateService);
  private allPlants = this.data.getPlants();
  allCount = this.allPlants.length;

  searchTerm = '';
  activeCat = signal<PlantCategory | 'all'>('all');

  categories: PlantCategory[] = ['flowering', 'foliage', 'edible', 'herb', 'tree', 'climber', 'succulent'];

  filtered = computed(() => {
    const cat = this.activeCat();
    const q = this.searchTerm.trim().toLowerCase();
    return this.allPlants.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (!q) return true;
      const hay = `${p.commonName} ${p.commonNameVi ?? ''} ${p.latinName} ${p.family} ${p.tags.join(' ')} ${p.notes} ${p.notesVi ?? ''}`.toLowerCase();
      return hay.includes(q);
    });
  });

  setCat(c: PlantCategory | 'all') { this.activeCat.set(c); }

  countFor(c: PlantCategory): number {
    return this.allPlants.filter(p => p.category === c).length;
  }

  formatPlanted(d: string): string {
    this.tr.locale();
    return this.tr.formatDate(d, { month: 'short', year: 'numeric' });
  }
}
