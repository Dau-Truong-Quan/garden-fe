import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { GardenDataService } from '../../core/services/garden-data.service';
import { TranslateService } from '../../core/services/translate.service';
import { BotanicalIllustrationComponent } from '../../shared/components/botanical-illustration.component';
import { Plant } from '../../core/models/plant.model';
import { TPipe, LocPipe } from '../../shared/pipes/t.pipe';

interface TodoItem { id: number; text: string; done: boolean; }

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, BotanicalIllustrationComponent, TPipe, LocPipe],
  template: `
    <div class="dashboard">

      <!-- Top bar -->
      <header class="dash-head">
        <div class="container">
          <div class="head-row">
            <div>
              <p class="eyebrow">{{ greeting() }} · {{ formattedToday() }}</p>
              <h1>{{ welcomeBack() }}</h1>
              <p class="sub">{{ headerNote() }}</p>
            </div>
            <div class="head-side">
              <div class="weather-card">
                <div class="w-icon" [innerHTML]="weatherIcon()"></div>
                <div>
                  <p class="w-temp">{{ weather().temp }}°</p>
                  <p class="w-desc">{{ weather().desc }} · {{ weather().place }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div class="container dash-grid">

        <!-- LEFT COLUMN -->
        <div class="col-main">

          <!-- Today in the garden -->
          <section class="panel">
            <div class="panel-head">
              <p class="eyebrow">{{ 'dashboard.todos.title' | t }}</p>
              <h2>{{ 'dashboard.todos.subtitle' | t }}</h2>
            </div>

            <ul class="todo-list">
              @for (t of todos(); track t.id) {
                <li class="todo" [class.done]="t.done">
                  <button class="t-check" (click)="toggleTodo(t.id)" [attr.aria-label]="t.done ? 'Mark not done' : 'Mark done'">
                    <span class="t-box">
                      @if (t.done) {
                        <svg viewBox="0 0 16 16" width="11" height="11">
                          <path d="M3 8 L7 12 L13 4" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                      }
                    </span>
                    <span class="t-text">{{ t.text }}</span>
                  </button>
                  <button class="t-del" (click)="removeTodo(t.id)" aria-label="Remove">×</button>
                </li>
              }
              @if (todos().length === 0) {
                <li class="todo-empty handwritten">{{ 'dashboard.todos.empty' | t }}</li>
              }
            </ul>

            <form class="todo-add" (submit)="addTodo($event)">
              <input
                type="text"
                [placeholder]="'dashboard.todos.placeholder' | t"
                [value]="newTodo()"
                (input)="newTodo.set($any($event.target).value)"
              />
              <button type="submit" class="btn btn-filled small" [disabled]="!newTodo().trim()">{{ 'dashboard.todos.add' | t }}</button>
            </form>
          </section>

          <!-- Favourite plants -->
          <section class="panel">
            <div class="panel-head">
              <p class="eyebrow">{{ 'dashboard.favs.eyebrow' | t }}</p>
              <h2>{{ 'dashboard.favs.title' | t }}</h2>
              <a routerLink="/plants" class="see-all">{{ 'dashboard.favs.all' | t }}</a>
            </div>

            <div class="fav-grid">
              @for (p of favouritePlants(); track p.id) {
                <button class="fav" (click)="toggleFav(p.id)">
                  <span class="bar" [style.background]="p.color"></span>
                  <div class="fav-art" [style.color]="p.color">
                    <app-botanical-illustration [name]="p.illustration" />
                  </div>
                  <p class="cat">{{ ('plants.cat.' + p.category) | t }}</p>
                  <h3>{{ p | loc : 'commonName' }}</h3>
                  <p class="latin"><em>{{ p.latinName }}</em></p>
                  <span class="star" [attr.aria-label]="'dashboard.favs.star' | t">★</span>
                </button>
              }
              @if (favouritePlants().length === 0) {
                <div class="empty-fav">
                  <p class="handwritten">{{ 'dashboard.favs.emptyTitle' | t }}</p>
                  <p>{{ 'dashboard.favs.empty' | t }}</p>
                  <a routerLink="/plants" class="btn">{{ 'dashboard.favs.browse' | t }}</a>
                </div>
              }
            </div>
          </section>

          <!-- Recent activity / journal -->
          <section class="panel">
            <div class="panel-head">
              <p class="eyebrow">{{ 'dashboard.recent.eyebrow' | t }}</p>
              <h2>{{ 'dashboard.recent.title' | t }}</h2>
              <a routerLink="/journal" class="see-all">{{ 'dashboard.recent.all' | t }}</a>
            </div>

            <ul class="recent">
              @for (e of recentEntries(); track e.id) {
                <li class="recent-item" [attr.data-season]="e.season">
                  <div class="r-bar"></div>
                  <div class="r-body">
                    <p class="r-meta">
                      <span class="season-tag">{{ ('common.' + e.season) | t }}</span>
                      <span class="dot">·</span>
                      <span>{{ formatDate(e.date) }}</span>
                      <span class="dot">·</span>
                      <span>{{ 'common.minRead' | t : { n: e.readMinutes } }}</span>
                    </p>
                    <h4>{{ e | loc : 'title' }}</h4>
                    <p class="r-excerpt"><em>{{ e | loc : 'excerpt' }}</em></p>
                  </div>
                </li>
              }
            </ul>
          </section>

        </div>

        <!-- RIGHT COLUMN -->
        <aside class="col-side">

          <!-- Stats -->
          <section class="panel stats">
            <p class="eyebrow">{{ 'dashboard.stats.title' | t }}</p>
            <ul class="stats-list">
              <li>
                <span class="s-num">{{ stats().plantCount }}</span>
                <span class="s-label">{{ 'dashboard.stats.plants' | t }}</span>
              </li>
              <li>
                <span class="s-num">{{ stats().familyCount }}</span>
                <span class="s-label">{{ 'dashboard.stats.families' | t }}</span>
              </li>
              <li>
                <span class="s-num">{{ stats().journalEntries }}</span>
                <span class="s-label">{{ 'dashboard.stats.entries' | t }}</span>
              </li>
              <li>
                <span class="s-num">{{ stats().yearsTended }}</span>
                <span class="s-label">{{ 'dashboard.stats.yearsTended' | t }}</span>
              </li>
              <li>
                <span class="s-num">{{ favouriteIds().length }}</span>
                <span class="s-label">{{ 'dashboard.stats.favourited' | t }}</span>
              </li>
              <li>
                <span class="s-num">{{ doneCount() }}/{{ todos().length }}</span>
                <span class="s-label">{{ 'dashboard.stats.tasks' | t }}</span>
              </li>
            </ul>
          </section>

          <!-- Season clock -->
          <section class="panel season-clock">
            <p class="eyebrow">{{ 'dashboard.clock.title' | t }}</p>
            <div class="clock">
              <svg viewBox="-110 -110 220 220" xmlns="http://www.w3.org/2000/svg">
                <circle r="100" fill="none" stroke="var(--moss-soft)" stroke-width="0.5" stroke-dasharray="2 4"/>
                <!-- season arcs -->
                <g fill="none" stroke-width="14" stroke-linecap="butt" opacity="0.7">
                  <!-- spring: -90 to 0 -->
                  <path d="M 0 -90 A 90 90 0 0 1 90 0" stroke="#7fa463"/>
                  <!-- summer: 0 to 90 -->
                  <path d="M 90 0 A 90 90 0 0 1 0 90" stroke="#c89b3a"/>
                  <!-- autumn: 90 to 180 -->
                  <path d="M 0 90 A 90 90 0 0 1 -90 0" stroke="#b8593a"/>
                  <!-- winter: 180 to 270 -->
                  <path d="M -90 0 A 90 90 0 0 1 0 -90" stroke="#5d3a4d"/>
                </g>
                <!-- season labels -->
                <g font-family="Cormorant Garamond" font-style="italic" font-size="11" fill="var(--moss-pale)" text-anchor="middle">
                  <text x="45" y="-50">{{ 'common.spring' | t }}</text>
                  <text x="45" y="55">{{ 'common.summer' | t }}</text>
                  <text x="-45" y="55">{{ 'common.autumn' | t }}</text>
                  <text x="-45" y="-50">{{ 'common.winter' | t }}</text>
                </g>
                <!-- today indicator -->
                <g [attr.transform]="'rotate(' + dayAngle() + ')'">
                  <line y2="-95" stroke="var(--terracotta)" stroke-width="2" stroke-linecap="round"/>
                  <circle cy="-95" r="4" fill="var(--terracotta)"/>
                </g>
                <!-- center -->
                <circle r="6" fill="var(--moss-deep)"/>
                <circle r="3" fill="var(--cream)"/>
              </svg>
            </div>
            <p class="clock-text" [innerHTML]="clockText()"></p>
            <p class="clock-tip handwritten">{{ seasonTip() }}</p>
          </section>

          <!-- Quick links -->
          <section class="panel quick">
            <p class="eyebrow">{{ 'dashboard.quick.title' | t }}</p>
            <a routerLink="/plants" class="q-link">
              <span>{{ 'dashboard.quick.plants' | t }}</span>
              <span class="arr">→</span>
            </a>
            <a routerLink="/gallery" class="q-link">
              <span>{{ 'dashboard.quick.gallery' | t }}</span>
              <span class="arr">→</span>
            </a>
            <a routerLink="/journal" class="q-link">
              <span>{{ 'dashboard.quick.journal' | t }}</span>
              <span class="arr">→</span>
            </a>
            <a routerLink="/shop" class="q-link">
              <span>{{ 'dashboard.quick.shop' | t }}</span>
              <span class="arr">→</span>
            </a>
            <a routerLink="/services" class="q-link">
              <span>{{ 'dashboard.quick.services' | t }}</span>
              <span class="arr">→</span>
            </a>
            <a routerLink="/contact" class="q-link">
              <span>{{ 'dashboard.quick.contact' | t }}</span>
              <span class="arr">→</span>
            </a>
          </section>

          <!-- Sign out -->
          <section class="panel signout">
            <p class="signout-name" [innerHTML]="signedInAs()"></p>
            <p class="signout-email">{{ user()?.email }}</p>
            <div class="signout-actions">
              <a routerLink="/profile" class="btn small">Edit profile</a>
              <button class="btn small" (click)="signOut()">{{ 'dashboard.signOut' | t }}</button>
            </div>
          </section>

        </aside>
      </div>
    </div>
  `,
  styles: [`
    .dashboard { padding-bottom: var(--s-9); min-height: 90vh; }

    /* HEAD */
    .dash-head {
      background: linear-gradient(180deg, var(--cream-warm) 0%, var(--paper) 100%);
      padding: var(--s-6) 0 var(--s-5);
      border-bottom: 1px solid var(--cream-deep);
      margin-bottom: var(--s-5);
    }
    .head-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: var(--s-4);
      flex-wrap: wrap;
    }
    .dash-head h1 {
      font-family: var(--font-display);
      font-size: clamp(2.2rem, 4vw, 3.6rem);
      font-weight: 400;
      color: var(--moss-deep);
      letter-spacing: -0.01em;
      margin: var(--s-2) 0 var(--s-2);
      line-height: 1.05;
    }
    .dash-head h1 em { color: var(--terracotta); font-style: italic; }
    .dash-head .sub {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.15rem;
      color: var(--ink-fade);
      margin: 0;
    }

    .weather-card {
      display: flex;
      gap: var(--s-3);
      align-items: center;
      background: var(--moss-deep);
      color: var(--cream);
      padding: var(--s-3) var(--s-4);
      min-width: 220px;
    }
    .w-icon { width: 40px; height: 40px; color: var(--ochre); }
    .w-icon ::ng-deep svg { width: 100%; height: 100%; }
    .w-temp {
      font-family: var(--font-display);
      font-size: 2.2rem;
      margin: 0;
      line-height: 1;
    }
    .w-desc {
      font-size: 0.78rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--moss-pale);
      margin: 4px 0 0;
    }

    /* GRID */
    .dash-grid {
      display: grid;
      grid-template-columns: 1.6fr 1fr;
      gap: var(--s-5);
      align-items: start;
    }

    /* PANEL */
    .panel {
      background: var(--cream);
      border: 1px solid var(--cream-deep);
      padding: var(--s-5);
      margin-bottom: var(--s-4);
    }
    .panel-head {
      margin-bottom: var(--s-4);
      position: relative;
    }
    .panel-head h2 {
      font-family: var(--font-display);
      font-size: 1.85rem;
      font-weight: 500;
      color: var(--moss-deep);
      margin: var(--s-1) 0 0;
      letter-spacing: -0.005em;
    }
    .see-all {
      position: absolute;
      right: 0; top: 0;
      font-family: var(--font-body);
      font-size: 0.78rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--terracotta);
      text-decoration: none;
      transition: gap var(--dur-quick);
    }
    .see-all:hover { letter-spacing: 0.16em; }

    /* TODOS */
    .todo-list { list-style: none; padding: 0; margin: 0 0 var(--s-3); }
    .todo {
      display: flex;
      align-items: center;
      gap: var(--s-2);
      padding: 12px 0;
      border-bottom: 1px dashed var(--cream-deep);
    }
    .todo:last-child { border-bottom: none; }
    .t-check {
      flex: 1;
      display: flex;
      align-items: center;
      gap: var(--s-2);
      background: transparent;
      border: none;
      padding: 0;
      cursor: pointer;
      text-align: left;
      font-family: inherit;
    }
    .t-box {
      width: 18px; height: 18px;
      border: 1px solid var(--moss-soft);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: var(--cream);
      transition: all var(--dur-quick) var(--ease-organic);
    }
    .todo.done .t-box { background: var(--moss-deep); border-color: var(--moss-deep); }
    .t-text {
      font-family: var(--font-display);
      font-size: 1.1rem;
      color: var(--ink);
      transition: color var(--dur-quick) var(--ease-organic);
    }
    .todo.done .t-text {
      color: var(--ink-fade);
      text-decoration: line-through;
      text-decoration-color: var(--moss-soft);
    }
    .t-del {
      background: transparent;
      border: none;
      color: var(--ink-fade);
      font-size: 1.4rem;
      line-height: 1;
      cursor: pointer;
      padding: 4px 8px;
      transition: color var(--dur-quick) var(--ease-organic);
    }
    .t-del:hover { color: var(--terracotta); }
    .todo-empty {
      font-family: var(--font-hand);
      font-size: 1.4rem;
      color: var(--moss-soft);
      text-align: center;
      padding: var(--s-4) 0;
    }

    .todo-add {
      display: flex;
      gap: var(--s-2);
      padding-top: var(--s-3);
      border-top: 1px solid var(--cream-deep);
    }
    .todo-add input {
      flex: 1;
      font-family: var(--font-display);
      font-size: 1rem;
      padding: 10px 12px;
      background: var(--paper);
      border: 1px solid var(--cream-deep);
      color: var(--ink);
      outline: none;
      transition: border-color var(--dur-quick) var(--ease-organic);
    }
    .todo-add input:focus { border-color: var(--moss-deep); }
    .btn.small {
      padding: 8px 18px;
      font-size: 0.74rem;
    }
    .btn:disabled { opacity: 0.5; cursor: not-allowed; }

    /* FAVOURITES */
    .fav-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: var(--s-3);
    }
    .fav {
      position: relative;
      text-align: left;
      padding: var(--s-3) var(--s-3) var(--s-4);
      background: var(--paper);
      border: 1px solid var(--cream-deep);
      cursor: pointer;
      font-family: inherit;
      transition: all var(--dur-mid) var(--ease-organic);
      overflow: hidden;
    }
    .fav:hover { transform: translateY(-3px); box-shadow: 0 14px 28px -16px rgba(28,24,20,0.18); }
    .fav .bar {
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 3px;
    }
    .fav-art {
      width: 50px; height: 60px;
      margin-bottom: var(--s-2);
    }
    .fav .cat {
      font-size: 0.68rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--moss-soft);
      margin: 0 0 4px;
    }
    .fav h3 {
      font-family: var(--font-display);
      font-size: 1.25rem;
      font-weight: 500;
      color: var(--moss-deep);
      margin: 0 0 4px;
      line-height: 1.15;
    }
    .fav .latin {
      font-family: var(--font-display);
      font-size: 0.95rem;
      color: var(--ink-fade);
      margin: 0;
    }
    .fav .star {
      position: absolute;
      top: var(--s-2); right: var(--s-3);
      color: var(--ochre);
      font-size: 1.1rem;
    }
    .empty-fav {
      grid-column: 1 / -1;
      text-align: center;
      padding: var(--s-5) 0;
    }
    .empty-fav .handwritten {
      font-family: var(--font-hand);
      font-size: 1.6rem;
      color: var(--moss-soft);
      margin: 0;
    }
    .empty-fav p {
      font-family: var(--font-display);
      font-style: italic;
      color: var(--ink-fade);
      margin: var(--s-1) 0 var(--s-3);
    }

    /* RECENT */
    .recent { list-style: none; padding: 0; margin: 0; }
    .recent-item {
      display: flex;
      gap: var(--s-3);
      padding: var(--s-3) 0;
      border-bottom: 1px dashed var(--cream-deep);
    }
    .recent-item:last-child { border-bottom: none; }
    .r-bar { width: 3px; flex-shrink: 0; }
    .recent-item[data-season="spring"] .r-bar { background: #7fa463; }
    .recent-item[data-season="summer"] .r-bar { background: var(--ochre); }
    .recent-item[data-season="autumn"] .r-bar { background: var(--terracotta); }
    .recent-item[data-season="winter"] .r-bar { background: var(--plum); }
    .r-meta {
      font-size: 0.78rem;
      color: var(--ink-fade);
      letter-spacing: 0.04em;
      margin: 0 0 6px;
    }
    .season-tag { text-transform: uppercase; letter-spacing: 0.14em; color: var(--moss-soft); font-size: 0.7rem; }
    .dot { margin: 0 6px; opacity: 0.5; }
    .recent-item h4 {
      font-family: var(--font-display);
      font-size: 1.3rem;
      font-weight: 500;
      color: var(--moss-deep);
      margin: 0 0 4px;
    }
    .r-excerpt {
      font-family: var(--font-display);
      font-size: 1rem;
      color: var(--ink-soft);
      margin: 0;
      line-height: 1.5;
    }

    /* RIGHT COL — STATS */
    .stats-list {
      list-style: none;
      padding: 0;
      margin: var(--s-3) 0 0;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--s-2);
    }
    .stats-list li {
      padding: var(--s-3) var(--s-2);
      background: var(--paper);
      border-left: 2px solid var(--moss-soft);
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .s-num {
      font-family: var(--font-display);
      font-size: 1.8rem;
      color: var(--moss-deep);
      line-height: 1;
    }
    .s-label {
      font-size: 0.7rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--ink-fade);
    }

    /* SEASON CLOCK */
    .season-clock { text-align: center; }
    .clock { width: 220px; height: 220px; margin: var(--s-3) auto; }
    .clock svg { width: 100%; height: 100%; }
    .clock-text {
      font-family: var(--font-display);
      font-size: 1.15rem;
      color: var(--ink-soft);
      margin: 0 0 var(--s-1);
    }
    .clock-text em { color: var(--terracotta); font-style: italic; }
    .clock-tip {
      font-family: var(--font-hand);
      font-size: 1.3rem;
      color: var(--moss-soft);
      margin: 0;
    }

    /* QUICK LINKS */
    .quick { padding: var(--s-3) var(--s-4); }
    .q-link {
      display: flex;
      justify-content: space-between;
      padding: 14px 0;
      border-bottom: 1px solid var(--cream-deep);
      text-decoration: none;
      font-family: var(--font-display);
      font-size: 1.1rem;
      color: var(--moss-deep);
      transition: color var(--dur-quick) var(--ease-organic);
    }
    .q-link:last-of-type { border-bottom: none; }
    .q-link:hover { color: var(--terracotta); }
    .q-link .arr {
      color: var(--moss-soft);
      transition: transform var(--dur-quick) var(--ease-organic);
    }
    .q-link:hover .arr { transform: translateX(4px); color: var(--terracotta); }

    /* SIGN OUT */
    .signout { background: var(--moss-deep); color: var(--cream); border-color: var(--moss-deep); }
    .signout-name {
      font-family: var(--font-display);
      font-size: 1.15rem;
      margin: 0;
      color: var(--cream);
    }
    .signout-name strong { color: var(--cream); }
    .signout-email {
      font-size: 0.85rem;
      color: var(--moss-pale);
      margin: 4px 0 var(--s-3);
      font-style: italic;
    }
    .signout .btn { color: var(--cream); border-color: var(--cream); }
    .signout .btn:hover { background: var(--cream); color: var(--moss-deep); }
    .signout-actions {
      display: flex;
      gap: var(--s-2);
      flex-wrap: wrap;
    }
    .signout-actions .btn { text-decoration: none; }

    @media (max-width: 880px) {
      .dash-grid { grid-template-columns: 1fr; }
      .head-row { align-items: flex-start; }
      .weather-card { width: 100%; }
    }
  `]
})
export class DashboardComponent {
  private auth = inject(AuthService);
  private data = inject(GardenDataService);
  private tr = inject(TranslateService);

  user = this.auth.user;
  stats = computed(() => this.data.getStats());
  plants: Plant[] = this.data.getPlants();
  entries = this.data.getJournal();

  // -- ToDos
  todos = signal<TodoItem[]>([
    { id: 1, text: 'Water the new climbers along the south wall', done: false },
    { id: 2, text: 'Deadhead the foxgloves before they seed everywhere', done: false },
    { id: 3, text: 'Take cuttings from the rosemary', done: true },
    { id: 4, text: 'Order tulip bulbs (paperwhite and Queen of Night)', done: false },
    { id: 5, text: 'Mulch the roses', done: true }
  ]);
  newTodo = signal('');
  doneCount = computed(() => this.todos().filter(t => t.done).length);

  toggleTodo(id: number) {
    this.todos.update(list => list.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }
  removeTodo(id: number) {
    this.todos.update(list => list.filter(t => t.id !== id));
  }
  addTodo(ev: Event) {
    ev.preventDefault();
    const text = this.newTodo().trim();
    if (!text) return;
    const next = Math.max(0, ...this.todos().map(t => t.id)) + 1;
    this.todos.update(list => [...list, { id: next, text, done: false }]);
    this.newTodo.set('');
  }

  // -- Favourites
  favouriteIds = signal<string[]>(['p1', 'p2', 'p3']);
  favouritePlants = computed<Plant[]>(() =>
    this.plants.filter(p => this.favouriteIds().includes(p.id))
  );
  toggleFav(id: string) {
    this.favouriteIds.update(ids =>
      ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id]
    );
  }

  // -- Recent journal
  recentEntries = computed(() => this.entries.slice(0, 3));

  // -- Greeting / date
  private now = new Date();
  greeting = computed(() => {
    this.tr.locale();
    const h = this.now.getHours();
    if (h < 5) return this.tr.t('dashboard.greeting.lateEvening');
    if (h < 12) return this.tr.t('dashboard.greeting.morning');
    if (h < 18) return this.tr.t('dashboard.greeting.afternoon');
    return this.tr.t('dashboard.greeting.evening');
  });
  formattedToday() {
    this.tr.locale();
    return this.tr.formatDate(this.now, { weekday: 'long', day: 'numeric', month: 'long' });
  }
  firstName = computed(() => {
    const u = this.user();
    return (u?.name || this.tr.t('dashboard.gardener')).split(' ')[0];
  });
  welcomeBack = computed(() => {
    this.tr.locale();
    return this.tr.t('dashboard.head.welcome', { name: `<em>${this.firstName()}</em>` });
  });
  headerNote = computed(() => {
    this.tr.locale();
    const tips = [
      this.tr.t('dashboard.tip.0'),
      this.tr.t('dashboard.tip.1'),
      this.tr.t('dashboard.tip.2'),
      this.tr.t('dashboard.tip.3'),
    ];
    return tips[this.now.getDate() % tips.length];
  });
  signedInAs = computed(() => {
    this.tr.locale();
    return this.tr.t('dashboard.signedInAs', { name: `<strong>${this.user()?.name ?? ''}</strong>` });
  });

  // -- Day of year & season
  dayOfYear = computed(() => {
    const start = new Date(this.now.getFullYear(), 0, 0);
    const diff = this.now.getTime() - start.getTime();
    return Math.floor(diff / 86400000);
  });
  // angle: 0deg = winter solstice (top, "winter quadrant top"); we map day of year
  // Using simple mapping: day 80 (~spring eqx) → spring start = -90deg from top
  dayAngle = computed(() => (this.dayOfYear() / 365) * 360);
  seasonName = computed(() => {
    this.tr.locale();
    const m = this.now.getMonth();
    if (m >= 2 && m <= 4) return this.tr.t('dashboard.season.spring');
    if (m >= 5 && m <= 7) return this.tr.t('dashboard.season.summer');
    if (m >= 8 && m <= 10) return this.tr.t('dashboard.season.autumn');
    return this.tr.t('dashboard.season.winter');
  });
  seasonTip = computed(() => {
    this.tr.locale();
    const m = this.now.getMonth();
    if (m >= 2 && m <= 4) return this.tr.t('dashboard.tip.spring');
    if (m >= 5 && m <= 7) return this.tr.t('dashboard.tip.summer');
    if (m >= 8 && m <= 10) return this.tr.t('dashboard.tip.autumn');
    return this.tr.t('dashboard.tip.winter');
  });
  clockText = computed(() => {
    this.tr.locale();
    return this.tr.t('dashboard.clock.text', {
      season: `<em>${this.seasonName()}</em>`,
      day: this.dayOfYear(),
    });
  });

  // -- Weather (mocked)
  private weatherStates = [
    { temp: 18, desc: 'Light cloud', icon: 'cloud' },
    { temp: 14, desc: 'Showers later', icon: 'rain' },
    { temp: 22, desc: 'Bright sun', icon: 'sun' },
    { temp: 9, desc: 'Misty morning', icon: 'mist' }
  ];
  weather = computed(() => {
    this.tr.locale();
    const idx = this.now.getDate() % this.weatherStates.length;
    const w = this.weatherStates[idx];
    return {
      temp: w.temp,
      icon: w.icon,
      desc: this.tr.t('dashboard.weather.' + w.icon),
      place: this.tr.t('dashboard.weather.place'),
    };
  });
  weatherIcon = computed(() => {
    const i = this.weather().icon;
    if (i === 'sun') {
      return `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="20" cy="20" r="7"/><g stroke-linecap="round"><line x1="20" y1="3" x2="20" y2="9"/><line x1="20" y1="31" x2="20" y2="37"/><line x1="3" y1="20" x2="9" y2="20"/><line x1="31" y1="20" x2="37" y2="20"/><line x1="8" y1="8" x2="12" y2="12"/><line x1="28" y1="28" x2="32" y2="32"/><line x1="32" y1="8" x2="28" y2="12"/><line x1="12" y1="28" x2="8" y2="32"/></g></svg>`;
    }
    if (i === 'rain') {
      return `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 22 Q 6 22 6 16 Q 6 10 12 10 Q 14 4 20 4 Q 28 4 28 12 Q 34 12 34 18 Q 34 22 30 22 Z"/><g stroke-linecap="round"><line x1="14" y1="28" x2="12" y2="34"/><line x1="22" y1="28" x2="20" y2="34"/><line x1="30" y1="28" x2="28" y2="34"/></g></svg>`;
    }
    if (i === 'mist') {
      return `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><line x1="6" y1="14" x2="34" y2="14"/><line x1="4" y1="20" x2="32" y2="20"/><line x1="8" y1="26" x2="36" y2="26"/><line x1="6" y1="32" x2="28" y2="32"/></svg>`;
    }
    // cloud
    return `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 28 Q 4 28 4 21 Q 4 14 12 14 Q 14 7 22 7 Q 32 7 32 16 Q 38 16 38 22 Q 38 28 32 28 Z"/></svg>`;
  });

  formatDate(d: string): string {
    this.tr.locale();
    return this.tr.formatDate(d, { day: 'numeric', month: 'short' });
  }

  signOut() {
    this.auth.logout();
  }
}
