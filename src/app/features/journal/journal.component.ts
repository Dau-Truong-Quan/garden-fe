import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GardenDataService } from '../../core/services/garden-data.service';
import { TranslateService } from '../../core/services/translate.service';
import { JournalEntry } from '../../core/models/plant.model';
import { BotanicalIllustrationComponent } from '../../shared/components/botanical-illustration.component';
import { CommentsLikesComponent } from '../../shared/components/comments-likes.component';
import { TPipe, LocPipe } from '../../shared/pipes/t.pipe';

@Component({
  selector: 'app-journal',
  standalone: true,
  imports: [CommonModule, BotanicalIllustrationComponent, CommentsLikesComponent, TPipe, LocPipe],
  template: `
    <article class="journal-page">

      <!-- HEADER -->
      <header class="page-head">
        <div class="container container-reading">
          <p class="eyebrow">{{ 'journal.head.eyebrow' | t }}</p>
          <h1 class="title">{{ 'journal.head.title.l' | t }} <em>{{ 'journal.head.title.r' | t }}</em>.</h1>
          <p class="subtitle">{{ 'journal.head.sub' | t }}</p>
          <div class="rule"></div>
        </div>
      </header>

      <!-- SEASON FILTER -->
      <div class="container">
        <div class="filter-row">
          <button
            class="chip"
            [class.active]="selectedSeason() === 'all'"
            (click)="selectedSeason.set('all')"
          >{{ 'common.allSeasons' | t }}</button>
          @for (s of seasons; track s) {
            <button
              class="chip"
              [class.active]="selectedSeason() === s"
              (click)="selectedSeason.set(s)"
            >{{ ('common.' + s) | t }}</button>
          }
        </div>
      </div>

      <!-- ENTRIES -->
      <div class="container container-reading entries">
        @if (selected(); as entry) {
          <!-- READING VIEW -->
          <div class="reading-view">
            <button class="back-link" (click)="selected.set(null)">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              {{ 'journal.back' | t }}
            </button>

            <div class="entry-art" [attr.data-season]="entry.season">
              <app-botanical-illustration [name]="seasonLeaf(entry.season)" />
            </div>

            <p class="entry-meta-top">
              <span class="season-tag">{{ ('common.' + entry.season) | t }}</span>
              <span class="dot">·</span>
              <span>{{ formatDate(entry.date) }}</span>
              <span class="dot">·</span>
              <span>{{ 'common.minRead' | t : { n: entry.readMinutes } }}</span>
            </p>

            <h2 class="entry-title">{{ entry | loc : 'title' }}</h2>
            <p class="entry-excerpt"><em>{{ entry | loc : 'excerpt' }}</em></p>

            <div class="rule short"></div>

            <div class="entry-body">
              @for (para of bodyParas(entry); track $index) {
                @if ($first) {
                  <p class="dropcap-para">
                    <span class="dropcap">{{ para.charAt(0) }}</span>{{ para.slice(1) }}
                  </p>
                } @else {
                  <p>{{ para }}</p>
                }
              }
            </div>

            <div class="signature">
              <p class="handwritten">{{ 'journal.signature' | t }}</p>
            </div>

            <!-- comments + likes -->
            <app-comments-likes [targetId]="entry.id" [targetLabel]="entry.title" />

            <!-- prev / next nav -->
            <nav class="entry-nav">
              @if (prevEntry(); as prev) {
                <button class="nav-card prev" (click)="selected.set(prev)">
                  <span class="nav-label">← {{ 'common.previous' | t }}</span>
                  <span class="nav-title">{{ prev | loc : 'title' }}</span>
                </button>
              } @else { <span></span> }
              @if (nextEntry(); as next) {
                <button class="nav-card next" (click)="selected.set(next)">
                  <span class="nav-label">{{ 'common.next' | t }} →</span>
                  <span class="nav-title">{{ next | loc : 'title' }}</span>
                </button>
              } @else { <span></span> }
            </nav>
          </div>
        } @else {
          <!-- INDEX VIEW -->
          <ul class="entries-list">
            @for (entry of filtered(); track entry.id; let i = $index) {
              <li class="entry-item" [style.--i]="i" [attr.data-season]="entry.season">
                <button class="entry-button" (click)="selected.set(entry); scrollUp()">
                  <div class="entry-side">
                    <p class="entry-num">№ {{ pad(i + 1) }}</p>
                    <p class="entry-date">{{ formatDateShort(entry.date) }}</p>
                    <p class="season-tag small">{{ ('common.' + entry.season) | t }}</p>
                  </div>
                  <div class="entry-main">
                    <h3>{{ entry | loc : 'title' }}</h3>
                    <p class="excerpt"><em>{{ entry | loc : 'excerpt' }}</em></p>
                    <p class="meta">
                      <span>{{ 'common.minRead' | t : { n: entry.readMinutes } }}</span>
                      <span class="dot">·</span>
                      <span>♥ {{ data.likeCount(entry.id) }}</span>
                      <span class="dot">·</span>
                      <span>{{ data.commentCount(entry.id) }} {{ (data.commentCount(entry.id) === 1 ? 'journal.notes.singular' : 'journal.notes.plural') | t }}</span>
                      <span class="dot">·</span>
                      <span class="read-link">{{ 'journal.read' | t }}</span>
                    </p>
                  </div>
                </button>
              </li>
            }
            @if (filtered().length === 0) {
              <li class="empty">
                <app-botanical-illustration name="thyme" />
                <p class="handwritten">{{ 'journal.empty' | t }}</p>
              </li>
            }
          </ul>
        }
      </div>
    </article>
  `,
  styles: [`
    .journal-page {
      padding: var(--s-7) 0 var(--s-8);
      min-height: 90vh;
    }

    .page-head {
      text-align: center;
      padding-bottom: var(--s-6);
    }
    .page-head .title {
      font-family: var(--font-display);
      font-size: clamp(2.4rem, 5vw, 4rem);
      font-weight: 400;
      color: var(--moss-deep);
      letter-spacing: -0.01em;
      margin: var(--s-2) 0 var(--s-3);
    }
    .page-head .title em {
      color: var(--terracotta);
      font-style: italic;
    }
    .page-head .subtitle {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.3rem;
      color: var(--ink-fade);
      max-width: 38ch;
      margin: 0 auto;
    }
    .rule {
      width: 60px; height: 1px;
      background: var(--moss-soft);
      margin: var(--s-4) auto;
    }
    .rule.short { width: 40px; margin: var(--s-5) 0; }

    .filter-row {
      display: flex;
      gap: var(--s-2);
      flex-wrap: wrap;
      justify-content: center;
      margin-bottom: var(--s-7);
    }
    .chip {
      font-family: var(--font-body);
      font-size: 0.78rem;
      letter-spacing: 0.12em;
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

    /* INDEX */
    .entries-list { list-style: none; padding: 0; margin: 0; }
    .entry-item {
      animation: fadeIn var(--dur-slow) var(--ease-organic) backwards;
      animation-delay: calc(var(--i) * 80ms);
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .entry-button {
      width: 100%;
      display: grid;
      grid-template-columns: 180px 1fr;
      gap: var(--s-5);
      padding: var(--s-5) 0;
      border: none;
      border-bottom: 1px solid var(--cream-deep);
      background: transparent;
      text-align: left;
      cursor: pointer;
      font-family: inherit;
      transition: padding var(--dur-mid) var(--ease-organic);
    }
    .entry-button:hover { padding-left: var(--s-3); }
    .entry-item:first-child .entry-button { border-top: 1px solid var(--cream-deep); }

    .entry-side {
      border-left: 2px solid;
      padding-left: var(--s-3);
    }
    .entry-item[data-season="spring"] .entry-side { border-color: #7fa463; }
    .entry-item[data-season="summer"] .entry-side { border-color: var(--ochre); }
    .entry-item[data-season="autumn"] .entry-side { border-color: var(--terracotta); }
    .entry-item[data-season="winter"] .entry-side { border-color: var(--plum); }

    .entry-num {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.3rem;
      color: var(--moss-soft);
      margin: 0;
    }
    .entry-date {
      font-size: 0.85rem;
      color: var(--ink-fade);
      letter-spacing: 0.04em;
      margin: 4px 0 var(--s-2);
    }
    .season-tag {
      font-size: 0.72rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--moss-soft);
    }
    .season-tag.small { font-size: 0.68rem; }

    .entry-main h3 {
      font-family: var(--font-display);
      font-size: 1.85rem;
      font-weight: 500;
      color: var(--moss-deep);
      margin: 0 0 var(--s-2);
      line-height: 1.15;
      letter-spacing: -0.005em;
    }
    .entry-main .excerpt {
      font-family: var(--font-display);
      font-size: 1.1rem;
      color: var(--ink-soft);
      margin: 0 0 var(--s-3);
      line-height: 1.5;
    }
    .entry-main .meta {
      font-size: 0.85rem;
      color: var(--ink-fade);
      letter-spacing: 0.02em;
      margin: 0;
    }
    .read-link { color: var(--terracotta); }
    .dot { margin: 0 8px; opacity: 0.5; }

    .empty {
      list-style: none;
      text-align: center;
      padding: var(--s-7) 0;
      color: var(--moss-soft);
    }
    .empty :is(svg, app-botanical-illustration) {
      display: block;
      margin: 0 auto var(--s-3);
      width: 80px; height: 96px;
      opacity: 0.5;
    }
    .empty .handwritten {
      font-family: var(--font-hand);
      font-size: 1.6rem;
      color: var(--moss-soft);
    }

    /* READING VIEW */
    .reading-view { animation: fadeIn var(--dur-slow) var(--ease-organic); }
    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-body);
      font-size: 0.85rem;
      letter-spacing: 0.06em;
      color: var(--moss-soft);
      background: transparent;
      border: none;
      padding: 0;
      margin-bottom: var(--s-5);
      cursor: pointer;
      transition: color var(--dur-quick) var(--ease-organic), gap var(--dur-quick) var(--ease-organic);
    }
    .back-link:hover { color: var(--terracotta); gap: 12px; }

    .entry-art {
      width: 70px; height: 84px;
      margin: 0 0 var(--s-3);
      color: var(--moss-soft);
    }
    .entry-art[data-season="spring"] { color: #7fa463; }
    .entry-art[data-season="summer"] { color: var(--ochre); }
    .entry-art[data-season="autumn"] { color: var(--terracotta); }
    .entry-art[data-season="winter"] { color: var(--plum); }

    .entry-meta-top {
      font-size: 0.85rem;
      color: var(--ink-fade);
      letter-spacing: 0.04em;
      margin: 0 0 var(--s-3);
    }
    .entry-title {
      font-family: var(--font-display);
      font-size: clamp(2.2rem, 4vw, 3.4rem);
      font-weight: 400;
      color: var(--moss-deep);
      letter-spacing: -0.01em;
      line-height: 1.1;
      margin: 0 0 var(--s-3);
    }
    .entry-excerpt {
      font-family: var(--font-display);
      font-size: 1.4rem;
      color: var(--ink-soft);
      margin: 0;
      line-height: 1.5;
    }

    .entry-body {
      font-family: var(--font-display);
      font-size: 1.18rem;
      line-height: 1.75;
      color: var(--ink-soft);
    }
    .entry-body p { margin: 0 0 var(--s-4); }

    .dropcap-para .dropcap {
      float: left;
      font-family: var(--font-display);
      font-style: italic;
      font-size: 4.5rem;
      line-height: 0.9;
      color: var(--terracotta);
      padding: 6px 12px 0 0;
      margin-top: 4px;
    }

    .signature {
      margin-top: var(--s-6);
      text-align: right;
    }
    .signature .handwritten {
      font-family: var(--font-hand);
      font-size: 1.8rem;
      color: var(--moss-soft);
    }

    .entry-nav {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--s-3);
      margin-top: var(--s-7);
      padding-top: var(--s-5);
      border-top: 1px dashed var(--cream-deep);
    }
    .nav-card {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: var(--s-3) var(--s-4);
      background: var(--cream);
      border: 1px solid var(--cream-deep);
      cursor: pointer;
      text-align: left;
      font-family: inherit;
      transition: all var(--dur-quick) var(--ease-organic);
    }
    .nav-card:hover { background: var(--cream-warm); border-color: var(--moss-soft); }
    .nav-card.next { text-align: right; }
    .nav-label {
      font-size: 0.72rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--moss-soft);
    }
    .nav-title {
      font-family: var(--font-display);
      font-style: italic;
      color: var(--moss-deep);
      font-size: 1.1rem;
    }

    @media (max-width: 720px) {
      .entry-button { grid-template-columns: 1fr; gap: var(--s-2); }
      .entry-side { border-left: none; border-top: 2px solid; padding: var(--s-2) 0 0; display: flex; gap: var(--s-3); align-items: baseline; }
      .entry-num { font-size: 1.1rem; }
      .entry-date { margin: 0; }
      .entry-nav { grid-template-columns: 1fr; }
      .nav-card.next { text-align: left; }
    }
  `]
})
export class JournalComponent {
  protected data = inject(GardenDataService);
  private tr = inject(TranslateService);

  entries: JournalEntry[] = this.data.getJournal();
  seasons: ('spring' | 'summer' | 'autumn' | 'winter')[] = ['spring', 'summer', 'autumn', 'winter'];

  selectedSeason = signal<'all' | 'spring' | 'summer' | 'autumn' | 'winter'>('all');
  selected = signal<JournalEntry | null>(null);

  filtered = computed(() => {
    const s = this.selectedSeason();
    if (s === 'all') return this.entries;
    return this.entries.filter(e => e.season === s);
  });

  prevEntry = computed(() => {
    const cur = this.selected();
    if (!cur) return null;
    const idx = this.entries.findIndex(e => e.id === cur.id);
    return idx > 0 ? this.entries[idx - 1] : null;
  });

  nextEntry = computed(() => {
    const cur = this.selected();
    if (!cur) return null;
    const idx = this.entries.findIndex(e => e.id === cur.id);
    return idx >= 0 && idx < this.entries.length - 1 ? this.entries[idx + 1] : null;
  });

  formatDate(d: string): string {
    this.tr.locale();
    return this.tr.formatDate(d, { day: 'numeric', month: 'long', year: 'numeric' });
  }
  formatDateShort(d: string): string {
    this.tr.locale();
    return this.tr.formatDate(d, { day: 'numeric', month: 'short', year: 'numeric' });
  }
  pad(n: number): string { return n.toString().padStart(2, '0'); }
  bodyParas(entry: JournalEntry): string[] {
    const body = this.tr.loc(entry as any, 'body') || entry.body;
    return body.split(/\n\s*\n/).map((p: string) => p.trim()).filter((p: string) => p.length > 0);
  }

  seasonLeaf(s: string): string {
    return { spring: 'foxglove', summer: 'rose', autumn: 'maple', winter: 'thyme' }[s] || 'philo';
  }

  scrollUp() {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
