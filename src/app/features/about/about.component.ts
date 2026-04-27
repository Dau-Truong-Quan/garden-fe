import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BotanicalIllustrationComponent } from '../../shared/components/botanical-illustration.component';
import { GardenDataService } from '../../core/services/garden-data.service';
import { TranslateService } from '../../core/services/translate.service';
import { TPipe } from '../../shared/pipes/t.pipe';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink, BotanicalIllustrationComponent, TPipe],
  template: `
    <article class="about-page">

      <!-- HERO -->
      <section class="about-hero">
        <div class="container">
          <div class="hero-grid">
            <div class="hero-text">
              <p class="eyebrow">{{ 'about.eyebrow' | t }}</p>
              <h1 class="title">{{ 'about.title.l' | t }} <em>{{ 'about.title.r' | t }}</em>.</h1>
              <p class="lead" [innerHTML]="leadHtml()"></p>
              <p class="handwritten">{{ 'about.welcome' | t }}</p>
            </div>

            <div class="hero-portrait">
              <div class="portrait-frame">
                <!-- Stylised portrait illustration in lieu of a real photo -->
                <svg viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="portraitBg" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stop-color="#2d4a32"/>
                      <stop offset="100%" stop-color="#1a2e1f"/>
                    </linearGradient>
                  </defs>
                  <rect width="240" height="300" fill="url(#portraitBg)"/>
                  <!-- backdrop foliage -->
                  <g stroke="#4a6b4f" stroke-width="1.2" fill="none" opacity="0.5">
                    <path d="M20 280 Q 30 200 50 160 Q 70 120 90 100"/>
                    <path d="M220 280 Q 210 220 195 180 Q 180 140 165 110"/>
                    <path d="M40 290 Q 50 260 65 240"/>
                    <path d="M195 290 Q 185 260 175 240"/>
                  </g>
                  <!-- silhouette -->
                  <g fill="#f5efe2">
                    <ellipse cx="120" cy="115" rx="38" ry="42"/>
                    <path d="M60 300 Q 60 220 80 195 Q 100 175 120 175 Q 140 175 160 195 Q 180 220 180 300 Z"/>
                  </g>
                  <!-- hair / hat suggestion -->
                  <path d="M82 105 Q 80 75 120 70 Q 160 75 158 105 Q 145 88 120 86 Q 95 88 82 105 Z" fill="#1c1814"/>
                  <!-- subtle face features -->
                  <g fill="#1c1814" opacity="0.7">
                    <circle cx="108" cy="118" r="2"/>
                    <circle cx="132" cy="118" r="2"/>
                    <path d="M110 138 Q 120 142 130 138" stroke="#1c1814" stroke-width="1.2" fill="none"/>
                  </g>
                  <!-- a sprig in hand -->
                  <g stroke="#6b8e5a" stroke-width="1.4" fill="none">
                    <path d="M150 230 Q 165 215 175 200"/>
                    <path d="M158 224 Q 165 218 168 212"/>
                    <path d="M162 220 Q 170 216 174 210"/>
                  </g>
                  <circle cx="175" cy="200" r="3" fill="#b8593a"/>
                </svg>
                <p class="caption">{{ 'about.portrait.caption' | t }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- STORY -->
      <section class="about-story">
        <div class="container container-reading">
          <div class="rule"></div>
          <p class="eyebrow centered">{{ 'about.story.eyebrow' | t }}</p>

          <div class="chapter">
            <h2><span class="ord">i.</span> {{ 'about.story.ch1.title' | t }}</h2>
            <p class="dropcap-para">
              <span class="dropcap">{{ ch1Initial() }}</span>{{ ch1Rest() }}
            </p>
            <p>{{ 'about.story.ch1.p2' | t }}</p>
          </div>

          <div class="chapter">
            <h2><span class="ord">ii.</span> {{ 'about.story.ch2.title' | t }}</h2>
            <p>{{ 'about.story.ch2.p1' | t }}</p>
            <p>{{ 'about.story.ch2.p2' | t }}</p>
          </div>

          <div class="chapter">
            <h2><span class="ord">iii.</span> {{ 'about.story.ch3.title' | t }}</h2>
            <p>{{ 'about.story.ch3.p1' | t }}</p>
            <p>{{ 'about.story.ch3.p2' | t }}</p>
          </div>
        </div>
      </section>

      <!-- STATS BAND -->
      <section class="stats-band">
        <div class="container">
          <div class="stats-grid">
            <div class="stat">
              <p class="stat-num">{{ stats().yearsTended }}</p>
              <p class="stat-label">{{ 'about.stats.years' | t }}</p>
            </div>
            <div class="stat">
              <p class="stat-num">{{ stats().plantCount }}</p>
              <p class="stat-label">{{ 'about.stats.plants' | t }}</p>
            </div>
            <div class="stat">
              <p class="stat-num">{{ stats().familyCount }}</p>
              <p class="stat-label">{{ 'about.stats.families' | t }}</p>
            </div>
            <div class="stat">
              <p class="stat-num">{{ stats().journalEntries }}</p>
              <p class="stat-label">{{ 'about.stats.entries' | t }}</p>
            </div>
            <div class="stat">
              <p class="stat-num">½</p>
              <p class="stat-label">{{ 'about.stats.acre' | t }}</p>
            </div>
            <div class="stat">
              <p class="stat-num">∞</p>
              <p class="stat-label">{{ 'about.stats.tea' | t }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- PRINCIPLES -->
      <section class="principles">
        <div class="container">
          <div class="section-head">
            <p class="eyebrow">{{ 'about.principles.eyebrow' | t }}</p>
            <h2>{{ 'about.principles.title' | t }}</h2>
          </div>

          <div class="principles-grid">
            <div class="principle">
              <div class="p-art"><app-botanical-illustration name="lavender" /></div>
              <h3><em>{{ 'about.principles.slow.title' | t }}</em></h3>
              <p>{{ 'about.principles.slow.body' | t }}</p>
            </div>

            <div class="principle">
              <div class="p-art"><app-botanical-illustration name="thyme" /></div>
              <h3><em>{{ 'about.principles.honest.title' | t }}</em></h3>
              <p>{{ 'about.principles.honest.body' | t }}</p>
            </div>

            <div class="principle">
              <div class="p-art"><app-botanical-illustration name="rose" /></div>
              <h3><em>{{ 'about.principles.local.title' | t }}</em></h3>
              <p>{{ 'about.principles.local.body' | t }}</p>
            </div>

            <div class="principle">
              <div class="p-art"><app-botanical-illustration name="philo" /></div>
              <h3><em>{{ 'about.principles.generous.title' | t }}</em></h3>
              <p>{{ 'about.principles.generous.body' | t }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- CALL TO ACTION -->
      <section class="about-cta">
        <div class="container container-reading">
          <div class="cta-card">
            <p class="eyebrow">{{ 'about.cta.eyebrow' | t }}</p>
            <h2>{{ 'about.cta.title' | t }}</h2>
            <p class="lead">{{ 'about.cta.lead' | t }}</p>
            <div class="cta-actions">
              <a routerLink="/journal" class="btn btn-filled">{{ 'about.cta.btn.read' | t }}</a>
              <a routerLink="/contact" class="btn">{{ 'about.cta.btn.contact' | t }}</a>
            </div>
          </div>
        </div>
      </section>

    </article>
  `,
  styles: [`
    .about-page { padding-bottom: var(--s-9); }

    /* HERO */
    .about-hero { padding: var(--s-7) 0 var(--s-7); }
    .hero-grid {
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: var(--s-7);
      align-items: center;
    }
    .hero-text .title {
      font-family: var(--font-display);
      font-size: clamp(2.6rem, 5.5vw, 4.6rem);
      font-weight: 400;
      color: var(--moss-deep);
      letter-spacing: -0.015em;
      line-height: 1.05;
      margin: var(--s-2) 0 var(--s-4);
    }
    .hero-text .title em { color: var(--terracotta); font-style: italic; }
    .hero-text .lead {
      font-family: var(--font-display);
      font-size: 1.25rem;
      line-height: 1.7;
      color: var(--ink-soft);
      max-width: 50ch;
    }
    .hero-text .lead strong {
      color: var(--moss-deep);
      font-weight: 600;
    }
    .hero-text .handwritten {
      font-family: var(--font-hand);
      font-size: 1.8rem;
      color: var(--terracotta);
      margin-top: var(--s-3);
    }

    .hero-portrait { display: flex; justify-content: center; }
    .portrait-frame {
      max-width: 320px;
      padding: var(--s-3);
      background: var(--cream);
      border: 1px solid var(--cream-deep);
      box-shadow: 0 30px 60px -30px rgba(28,24,20,0.25);
      transform: rotate(1.5deg);
      transition: transform var(--dur-mid) var(--ease-organic);
    }
    .portrait-frame:hover { transform: rotate(0); }
    .portrait-frame svg {
      width: 100%;
      display: block;
      border: 1px solid rgba(28,24,20,0.1);
    }
    .portrait-frame .caption {
      font-family: var(--font-hand);
      font-size: 1.25rem;
      color: var(--ink-fade);
      text-align: center;
      margin: var(--s-2) 0 0;
    }

    /* STORY */
    .about-story { padding: var(--s-6) 0; }
    .rule {
      width: 60px; height: 1px;
      background: var(--moss-soft);
      margin: 0 auto var(--s-4);
    }
    .eyebrow.centered { text-align: center; display: block; margin-bottom: var(--s-6); }

    .chapter { margin-bottom: var(--s-7); }
    .chapter h2 {
      font-family: var(--font-display);
      font-size: 2.2rem;
      font-weight: 500;
      color: var(--moss-deep);
      letter-spacing: -0.005em;
      margin: 0 0 var(--s-4);
      display: flex;
      align-items: baseline;
      gap: var(--s-3);
    }
    .chapter h2 .ord {
      font-style: italic;
      color: var(--terracotta);
      font-size: 1.4rem;
    }
    .chapter p {
      font-family: var(--font-display);
      font-size: 1.18rem;
      line-height: 1.75;
      color: var(--ink-soft);
      margin: 0 0 var(--s-3);
    }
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

    /* STATS */
    .stats-band {
      background: var(--moss-deep);
      color: var(--cream);
      padding: var(--s-7) 0;
      margin: var(--s-6) 0;
      position: relative;
    }
    .stats-band::before, .stats-band::after {
      content: '';
      position: absolute;
      left: 0; right: 0;
      height: 1px;
      background: var(--moss-soft);
    }
    .stats-band::before { top: 0; }
    .stats-band::after { bottom: 0; }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: var(--s-4);
    }
    .stat { text-align: center; }
    .stat-num {
      font-family: var(--font-display);
      font-size: 3rem;
      font-weight: 400;
      color: var(--cream);
      margin: 0;
      line-height: 1;
    }
    .stat-label {
      font-size: 0.74rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--moss-pale);
      margin: 12px 0 0;
    }

    /* PRINCIPLES */
    .principles { padding: var(--s-7) 0; }
    .section-head {
      text-align: center;
      margin-bottom: var(--s-6);
    }
    .section-head h2 {
      font-family: var(--font-display);
      font-size: 2.6rem;
      font-weight: 400;
      color: var(--moss-deep);
      margin: var(--s-2) 0 0;
      letter-spacing: -0.01em;
    }
    .principles-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: var(--s-5);
    }
    .principle {
      text-align: center;
      padding: var(--s-4) var(--s-3);
      background: var(--cream);
      border: 1px solid var(--cream-deep);
      transition: transform var(--dur-mid) var(--ease-organic), box-shadow var(--dur-mid) var(--ease-organic);
    }
    .principle:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 40px -20px rgba(28,24,20,0.18);
    }
    .p-art {
      width: 70px; height: 84px;
      margin: 0 auto var(--s-3);
      color: var(--moss-soft);
    }
    .principle h3 {
      font-family: var(--font-display);
      font-size: 1.6rem;
      font-weight: 500;
      color: var(--moss-deep);
      margin: 0 0 var(--s-2);
    }
    .principle h3 em { color: var(--terracotta); font-style: italic; }
    .principle p {
      font-family: var(--font-display);
      font-size: 1.05rem;
      line-height: 1.6;
      color: var(--ink-soft);
      margin: 0;
    }

    /* CTA */
    .about-cta { padding: var(--s-6) 0 0; }
    .cta-card {
      background: var(--cream-warm);
      padding: var(--s-7) var(--s-6);
      border: 1px solid var(--cream-deep);
      text-align: center;
      position: relative;
    }
    .cta-card .eyebrow { display: block; margin-bottom: var(--s-2); }
    .cta-card h2 {
      font-family: var(--font-display);
      font-size: 2.4rem;
      font-weight: 400;
      color: var(--moss-deep);
      margin: 0 0 var(--s-3);
    }
    .cta-card .lead {
      font-family: var(--font-display);
      font-size: 1.15rem;
      line-height: 1.65;
      color: var(--ink-soft);
      max-width: 52ch;
      margin: 0 auto var(--s-5);
    }
    .cta-actions {
      display: flex;
      gap: var(--s-3);
      justify-content: center;
      flex-wrap: wrap;
    }

    @media (max-width: 880px) {
      .hero-grid { grid-template-columns: 1fr; gap: var(--s-5); }
      .hero-portrait { order: -1; }
      .portrait-frame { max-width: 240px; }
      .stats-grid { grid-template-columns: repeat(3, 1fr); gap: var(--s-5) var(--s-3); }
      .stat-num { font-size: 2.4rem; }
    }
    @media (max-width: 480px) {
      .stats-grid { grid-template-columns: repeat(2, 1fr); }
      .chapter h2 { flex-direction: column; gap: 4px; }
    }
  `]
})
export class AboutComponent {
  private data = inject(GardenDataService);
  private tr = inject(TranslateService);
  stats = computed(() => this.data.getStats());

  leadHtml(): string {
    this.tr.locale();
    const name = this.tr.t('about.lead.name');
    return this.tr.t('about.lead', { name: `<strong>${name}</strong>` });
  }

  ch1Initial(): string {
    this.tr.locale();
    return this.tr.t('about.story.ch1.p1').charAt(0);
  }
  ch1Rest(): string {
    this.tr.locale();
    return this.tr.t('about.story.ch1.p1').slice(1);
  }
}
