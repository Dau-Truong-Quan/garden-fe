import { Component, inject, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GardenDataService } from '../../core/services/garden-data.service';
import { TranslateService } from '../../core/services/translate.service';
import { ShopItem, Service } from '../../core/models/plant.model';
import { BotanicalIllustrationComponent } from '../../shared/components/botanical-illustration.component';
import { TPipe, LocPipe } from '../../shared/pipes/t.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, BotanicalIllustrationComponent, TPipe, LocPipe],
  template: `
    <!-- HERO -->
    <section class="hero">
      <div class="hero__bg" aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" class="hero__hills">
          <defs>
            <linearGradient id="hill1" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stop-color="#3d6e3a" stop-opacity="0.18"/>
              <stop offset="1" stop-color="#3d6e3a" stop-opacity="0.04"/>
            </linearGradient>
            <linearGradient id="hill2" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stop-color="#2d4a32" stop-opacity="0.12"/>
              <stop offset="1" stop-color="#2d4a32" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <path d="M0,720 Q360,580 720,640 T1440,600 L1440,900 L0,900 Z" fill="url(#hill1)"/>
          <path d="M0,800 Q360,700 720,740 T1440,720 L1440,900 L0,900 Z" fill="url(#hill2)"/>
        </svg>
      </div>

      <div class="hero__art hero__art--left" aria-hidden="true">
        <app-botanical-illustration name="foxglove" size="280"></app-botanical-illustration>
      </div>
      <div class="hero__art hero__art--right" aria-hidden="true">
        <app-botanical-illustration name="lavender" size="320"></app-botanical-illustration>
      </div>

      <div class="hero__inner">
        <span class="eyebrow hero__eyebrow">{{ 'home.hero.eyebrow' | t : { volume: stats.yearsTended } }}</span>

        <h1 class="hero__title">
          {{ 'home.hero.title.line1' | t }}<br>
          <em>{{ 'home.hero.title.line2' | t }}</em><br>
          {{ 'home.hero.title.line3' | t }}
        </h1>

        <p class="hero__sub">
          {{ 'home.hero.sub' | t }}
        </p>

        <div class="hero__cta">
          <a routerLink="/shop" class="btn btn-filled">{{ 'home.hero.cta.shop' | t }}</a>
          <a routerLink="/services" class="btn">{{ 'home.hero.cta.services' | t }}</a>
        </div>

        <div class="hero__metrics">
          <div class="metric">
            <span class="metric__num">{{ stats.plantCount }}</span>
            <span class="metric__lbl">{{ 'home.hero.metric.plants' | t }}</span>
          </div>
          <div class="metric">
            <span class="metric__num">{{ stats.familyCount }}</span>
            <span class="metric__lbl">{{ 'home.hero.metric.families' | t }}</span>
          </div>
          <div class="metric">
            <span class="metric__num">{{ stats.journalEntries }}</span>
            <span class="metric__lbl">{{ 'home.hero.metric.notes' | t }}</span>
          </div>
          <div class="metric">
            <span class="metric__num">{{ stats.yearsTended }}</span>
            <span class="metric__lbl">{{ 'home.hero.metric.years' | t }}</span>
          </div>
        </div>
      </div>

      <div class="hero__scroll" aria-hidden="true">
        <span>{{ 'home.hero.scroll' | t }}</span>
        <span class="hero__scroll-line"></span>
      </div>
    </section>

    <!-- INTRO -->
    <section class="intro container-reading">
      <span class="eyebrow">{{ 'home.intro.eyebrow' | t }}</span>
      <span class="rule"></span>
      <p class="intro__text">
        {{ 'home.intro.text' | t }}
        {{ 'home.intro.text2' | t }}
      </p>
      <p class="handwritten intro__handwritten">{{ 'home.intro.signature' | t }}</p>
    </section>

    <!-- FEATURED PLANTS -->
    <section class="featured container">
      <div class="featured__head">
        <div>
          <span class="eyebrow">{{ 'home.featured.eyebrow' | t }}</span>
          <h2 class="featured__title">{{ 'home.featured.title.l' | t }} <em>{{ 'home.featured.title.r' | t }}</em></h2>
        </div>
        <a routerLink="/plants" class="featured__all">{{ 'home.featured.all' | t : { n: stats.plantCount } }}</a>
      </div>

      <div class="featured__grid">
        @for (plant of featuredPlants; track plant.id; let i = $index) {
          <article class="plant-card fade-up" [style.--accent]="plant.color" [style.transition-delay.ms]="i * 80">
            <div class="plant-card__art">
              <app-botanical-illustration [name]="plant.illustration" size="140"></app-botanical-illustration>
            </div>
            <div class="plant-card__body">
              <span class="plant-card__cat">{{ ('plants.cat.' + plant.category) | t }}</span>
              <h3 class="plant-card__name">{{ plant | loc : 'commonName' }}</h3>
              <p class="plant-card__latin">{{ plant.latinName }}</p>
              <p class="plant-card__notes">{{ plant | loc : 'notes' }}</p>
              <dl class="plant-card__meta">
                <div><dt>{{ 'plants.meta.light' | t }}</dt><dd>{{ ('plants.light.' + plant.light) | t }}</dd></div>
                <div><dt>{{ 'plants.meta.water' | t }}</dt><dd>{{ ('plants.water.' + plant.water) | t }}</dd></div>
                <div><dt>{{ 'plants.meta.difficulty' | t }}</dt><dd>{{ ('plants.diff.' + plant.difficulty) | t }}</dd></div>
              </dl>
            </div>
          </article>
        }
      </div>
    </section>

    <!-- TODAY AT THE STAND -->
    <section class="stand container">
      <div class="featured__head">
        <div>
          <span class="eyebrow">{{ 'home.stand.eyebrow' | t : { today: today() } }}</span>
          <h2 class="featured__title">{{ 'home.stand.title.l' | t }} <em>{{ 'home.stand.title.r' | t }}.</em></h2>
        </div>
        <a routerLink="/shop" class="featured__all">{{ 'home.stand.all' | t }}</a>
      </div>

      <div class="stand__grid">
        @for (item of standPreview; track item.id; let i = $index) {
          <article class="stand__card fade-up" [style.--accent]="item.color" [style.transition-delay.ms]="i * 80">
            <div class="stand__art">
              <app-botanical-illustration [name]="item.illustration" size="100"></app-botanical-illustration>
            </div>
            <div class="stand__body">
              <p class="stand__avail" [attr.data-state]="item.availability">
                {{ ('shop.avail.' + item.availability + '.long') | t }}
              </p>
              <h3 class="stand__title">{{ item | loc : 'title' }}</h3>
              <p class="stand__desc">{{ item | loc : 'description' }}</p>
              <p class="stand__price">
                <span>{{ item.currency }}{{ item.price }}</span>
                <span class="stand__unit">{{ 'shop.per' | t : { unit: (item | loc : 'unit') } }}</span>
              </p>
            </div>
          </article>
        }
      </div>
    </section>

    <!-- SERVICES BAND -->
    <section class="svc-band container">
      <div class="featured__head">
        <div>
          <span class="eyebrow">{{ 'home.svc.eyebrow' | t }}</span>
          <h2 class="featured__title">{{ 'home.svc.title.l' | t }} <em>{{ 'home.svc.title.r' | t }}.</em></h2>
        </div>
        <a routerLink="/services" class="featured__all">{{ 'home.svc.all' | t }}</a>
      </div>

      <div class="svc-band__grid">
        @for (svc of servicesPreview; track svc.id; let i = $index) {
          <article class="svc-band__card fade-up" [style.--accent]="svc.color" [style.transition-delay.ms]="i * 80">
            <div class="svc-band__art">
              <app-botanical-illustration [name]="svc.illustration" size="80"></app-botanical-illustration>
            </div>
            <span class="svc-band__cat">{{ ('services.cat.' + svc.category) | t }}</span>
            <h3 class="svc-band__title">{{ svc | loc : 'title' }}</h3>
            <p class="svc-band__tag"><em>{{ svc | loc : 'tagline' }}</em></p>
            <p class="svc-band__from">{{ 'services.meta.from' | t }} {{ svc.currency }}{{ svc.priceFrom }} · {{ svc | loc : 'duration' }}</p>
            <a routerLink="/services" [fragment]="'svc-' + svc.id" class="svc-band__more">{{ 'common.learnMore' | t }}</a>
          </article>
        }
      </div>
    </section>

    <!-- SEASONS BAND -->
    <section class="seasons">
      <div class="container">
        <h2 class="seasons__title">{{ 'home.seasons.title.l' | t }} <em>{{ 'home.seasons.title.r' | t }}</em></h2>
        <div class="seasons__grid">
          <div class="season season--spring">
            <span class="season__ord">i.</span>
            <h3>{{ 'home.seasons.spring.title' | t }}</h3>
            <p>{{ 'home.seasons.spring.body' | t }}</p>
          </div>
          <div class="season season--summer">
            <span class="season__ord">ii.</span>
            <h3>{{ 'home.seasons.summer.title' | t }}</h3>
            <p>{{ 'home.seasons.summer.body' | t }}</p>
          </div>
          <div class="season season--autumn">
            <span class="season__ord">iii.</span>
            <h3>{{ 'home.seasons.autumn.title' | t }}</h3>
            <p>{{ 'home.seasons.autumn.body' | t }}</p>
          </div>
          <div class="season season--winter">
            <span class="season__ord">iv.</span>
            <h3>{{ 'home.seasons.winter.title' | t }}</h3>
            <p>{{ 'home.seasons.winter.body' | t }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- LATEST JOURNAL -->
    <section class="journal-preview container">
      <div class="featured__head">
        <div>
          <span class="eyebrow">{{ 'home.journal.eyebrow' | t }}</span>
          <h2 class="featured__title">{{ 'home.journal.title.l' | t }} <em>{{ 'home.journal.title.r' | t }}</em></h2>
        </div>
        <a routerLink="/journal" class="featured__all">{{ 'home.journal.all' | t }}</a>
      </div>
      <div class="journal-preview__list">
        @for (entry of latestJournal; track entry.id) {
          <a routerLink="/journal" class="j-card fade-up" [attr.data-season]="entry.season">
            <span class="j-card__date">{{ formatShort(entry.date) }}</span>
            <h3 class="j-card__title">{{ entry | loc : 'title' }}</h3>
            <p class="j-card__excerpt">{{ entry | loc : 'excerpt' }}</p>
            <span class="j-card__more">{{ 'common.minRead' | t : { n: entry.readMinutes } }} · {{ ('common.' + entry.season) | t }} →</span>
          </a>
        }
      </div>
    </section>

    <!-- CTA -->
    <section class="cta container">
      <div class="cta__inner">
        <span class="eyebrow">{{ 'home.cta.eyebrow' | t }}</span>
        <h2>{{ 'home.cta.title.l' | t }}<br><em>{{ 'home.cta.title.r' | t }}</em></h2>
        <p>{{ 'home.cta.lead' | t }}</p>
        <div class="cta__btns">
          <a routerLink="/register" class="btn btn-filled">{{ 'home.cta.btn.register' | t }}</a>
          <a routerLink="/about" class="btn">{{ 'home.cta.btn.about' | t }}</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; }

    /* === HERO === */
    .hero {
      position: relative;
      min-height: 92vh;
      display: grid;
      align-items: center;
      overflow: hidden;
    }
    .hero__bg { position: absolute; inset: 0; pointer-events: none; }
    .hero__hills { width: 100%; height: 100%; }

    .hero__art {
      position: absolute;
      color: var(--moss-soft);
      opacity: 0.18;
      pointer-events: none;
    }
    .hero__art--left { left: -40px; bottom: 60px; transform: rotate(-8deg); animation: float 12s ease-in-out infinite; }
    .hero__art--right { right: -60px; top: 80px; transform: rotate(12deg); animation: float 14s ease-in-out infinite reverse; opacity: 0.15; }
    @keyframes float {
      0%, 100% { transform: translateY(0) rotate(var(--r, -8deg)); }
      50% { transform: translateY(-16px) rotate(calc(var(--r, -8deg) + 3deg)); }
    }

    .hero__inner {
      position: relative;
      max-width: var(--max-w);
      margin: 0 auto;
      padding: 120px 24px 80px;
      z-index: 2;
    }

    .hero__eyebrow {
      display: block;
      animation: fadeIn 1s var(--ease-organic) 0.1s both;
    }

    .hero__title {
      font-size: clamp(3rem, 9vw, 7.5rem);
      line-height: 0.98;
      font-weight: 300;
      margin: 28px 0 36px;
      max-width: 11ch;
      animation: fadeUp 1s var(--ease-organic) 0.2s both;
    }
    .hero__title em {
      font-style: italic;
      color: var(--terracotta);
      font-weight: 300;
    }

    .hero__sub {
      font-family: var(--font-display);
      font-style: italic;
      font-size: clamp(1.15rem, 1.8vw, 1.4rem);
      line-height: 1.5;
      color: var(--ink-soft);
      max-width: 540px;
      margin-bottom: 48px;
      animation: fadeUp 1s var(--ease-organic) 0.4s both;
    }

    .hero__cta {
      display: flex; gap: 16px; flex-wrap: wrap;
      animation: fadeUp 1s var(--ease-organic) 0.55s both;
    }

    .hero__metrics {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      margin-top: 96px;
      padding-top: 32px;
      border-top: 1px solid rgba(45, 74, 50, 0.15);
      gap: 24px;
      animation: fadeUp 1s var(--ease-organic) 0.7s both;
    }
    .metric { display: flex; flex-direction: column; gap: 6px; }
    .metric__num {
      font-family: var(--font-display);
      font-size: clamp(2.4rem, 4vw, 3.6rem);
      font-weight: 300;
      color: var(--moss-deep);
      line-height: 1;
    }
    .metric__lbl {
      font-size: 0.72rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--ink-fade);
    }

    .hero__scroll {
      position: absolute;
      bottom: 24px; left: 50%;
      transform: translateX(-50%);
      font-size: 0.7rem;
      letter-spacing: 0.32em;
      text-transform: uppercase;
      color: var(--moss-soft);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      z-index: 2;
    }
    .hero__scroll-line {
      width: 1px; height: 40px;
      background: var(--moss-soft);
      animation: scrollLine 2.4s ease-in-out infinite;
      transform-origin: top;
    }
    @keyframes scrollLine {
      0%, 100% { transform: scaleY(0.4); opacity: 0.4; }
      50% { transform: scaleY(1); opacity: 1; }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* === INTRO === */
    .intro {
      padding: 120px 24px;
      text-align: center;
    }
    .intro .rule { margin: 16px auto 32px; }
    .intro__text {
      font-family: var(--font-display);
      font-size: clamp(1.3rem, 2vw, 1.7rem);
      line-height: 1.55;
      color: var(--ink-soft);
      font-weight: 300;
    }
    .dropcap {
      font-size: 4rem;
      float: left;
      line-height: 1;
      margin: 6px 12px 0 0;
      color: var(--terracotta);
      font-style: italic;
    }
    .intro__handwritten {
      margin-top: 48px;
      font-size: 2rem;
      color: var(--bark-soft);
    }

    /* === FEATURED === */
    .featured { padding: 80px 24px; }
    .featured__head {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 24px;
      margin-bottom: 56px;
      flex-wrap: wrap;
    }
    .featured__title {
      font-size: clamp(2.4rem, 5vw, 4rem);
      margin-top: 12px;
    }
    .featured__title em { color: var(--terracotta); font-style: italic; font-weight: 300; }
    .featured__all {
      font-size: 0.78rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--moss-deep);
      border-bottom: 1px solid var(--moss-deep);
      padding-bottom: 4px;
      transition: color var(--dur-quick), border-color var(--dur-quick);
    }
    .featured__all:hover { color: var(--terracotta); border-bottom-color: var(--terracotta); }

    .featured__grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 24px;
    }

    .plant-card {
      background: var(--cream);
      border: 1px solid rgba(45, 74, 50, 0.1);
      padding: 32px 28px 28px;
      display: flex;
      flex-direction: column;
      position: relative;
      transition: transform var(--dur-mid) var(--ease-organic), box-shadow var(--dur-mid) var(--ease-organic);
    }
    .plant-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0;
      width: 32px; height: 4px;
      background: var(--accent, var(--moss-deep));
    }
    .plant-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 24px 48px -24px rgba(45, 74, 50, 0.18);
    }
    .plant-card__art {
      align-self: flex-start;
      color: var(--accent, var(--moss-deep));
      margin-bottom: 16px;
      transition: transform var(--dur-mid) var(--ease-organic);
    }
    .plant-card:hover .plant-card__art { transform: scale(1.04) rotate(-2deg); }

    .plant-card__cat {
      font-size: 0.68rem;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: var(--ink-fade);
    }
    .plant-card__name {
      font-size: 1.65rem;
      margin: 6px 0 4px;
    }
    .plant-card__latin {
      font-family: var(--font-display);
      font-style: italic;
      color: var(--ink-fade);
      margin-bottom: 14px;
      font-size: 0.95rem;
    }
    .plant-card__notes {
      font-size: 0.92rem;
      line-height: 1.55;
      margin-bottom: 24px;
      color: var(--ink-soft);
    }
    .plant-card__meta {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-top: auto;
      padding-top: 16px;
      border-top: 1px dashed rgba(45, 74, 50, 0.18);
    }
    .plant-card__meta dt {
      font-size: 0.62rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--ink-fade);
      margin-bottom: 4px;
    }
    .plant-card__meta dd {
      font-size: 0.85rem;
      color: var(--moss-deep);
      text-transform: capitalize;
    }

    /* === STAND === */
    .stand { padding: 40px 24px 80px; }
    .stand__grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 24px;
    }
    .stand__card {
      background: var(--cream);
      border: 1px solid rgba(45, 74, 50, 0.1);
      padding: 28px 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      position: relative;
      transition: transform var(--dur-mid) var(--ease-organic), box-shadow var(--dur-mid) var(--ease-organic);
    }
    .stand__card::before {
      content: '';
      position: absolute;
      top: 0; left: 0;
      width: 32px; height: 4px;
      background: var(--accent, var(--moss-deep));
    }
    .stand__card:hover {
      transform: translateY(-4px);
      box-shadow: 0 24px 48px -24px rgba(45, 74, 50, 0.18);
    }
    .stand__art {
      align-self: flex-start;
      color: var(--accent, var(--moss-deep));
    }
    .stand__avail {
      font-size: 0.66rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      align-self: flex-start;
      padding: 3px 10px;
      border-radius: 999px;
      margin: 0;
    }
    .stand__avail[data-state="available"]   { background: rgba(107,142,90,0.18); color: var(--moss-deep); }
    .stand__avail[data-state="limited"]     { background: rgba(200,155,58,0.22); color: #6e5520; }
    .stand__avail[data-state="sold-out"]    { background: rgba(184,89,58,0.18); color: var(--terracotta); }
    .stand__title {
      font-family: var(--font-display);
      font-size: 1.5rem;
      color: var(--moss-deep);
      line-height: 1.15;
      margin: 0;
    }
    .stand__desc {
      font-family: var(--font-display);
      font-style: italic;
      color: var(--ink-soft);
      line-height: 1.55;
      font-size: 1rem;
    }
    .stand__price {
      font-family: var(--font-display);
      font-size: 1.4rem;
      color: var(--terracotta);
      margin: auto 0 0;
      display: flex;
      align-items: baseline;
      gap: 8px;
    }
    .stand__unit {
      font-size: 0.78rem;
      color: var(--ink-fade);
      letter-spacing: 0.08em;
    }

    /* === SERVICES BAND === */
    .svc-band {
      padding: 40px 24px 80px;
    }
    .svc-band__grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 24px;
    }
    .svc-band__card {
      background: var(--paper);
      border: 1px solid rgba(45, 74, 50, 0.1);
      border-top: 3px solid var(--accent, var(--moss-deep));
      padding: 28px 24px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      transition: transform var(--dur-mid) var(--ease-organic);
    }
    .svc-band__card:hover { transform: translateY(-4px); }
    .svc-band__art {
      color: var(--accent, var(--moss-deep));
      margin-bottom: 4px;
    }
    .svc-band__cat {
      font-size: 0.66rem;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: var(--ink-fade);
    }
    .svc-band__title {
      font-family: var(--font-display);
      font-size: 1.45rem;
      color: var(--moss-deep);
      line-height: 1.15;
      margin: 4px 0 4px;
    }
    .svc-band__tag {
      font-family: var(--font-display);
      color: var(--terracotta);
      font-size: 1rem;
      margin: 0;
    }
    .svc-band__from {
      font-size: 0.85rem;
      color: var(--ink-fade);
      letter-spacing: 0.04em;
      margin: 4px 0 12px;
    }
    .svc-band__more {
      margin-top: auto;
      font-size: 0.74rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--moss-deep);
      align-self: flex-start;
      border-bottom: 1px solid var(--moss-deep);
      padding-bottom: 4px;
    }
    .svc-band__more:hover { color: var(--terracotta); border-bottom-color: var(--terracotta); }

    /* === SEASONS === */
    .seasons {
      background: var(--moss-deep);
      color: var(--cream);
      padding: 120px 0;
      margin: 80px 0;
      position: relative;
    }
    .seasons::before, .seasons::after {
      content: '';
      position: absolute;
      left: 0; right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--moss-soft), transparent);
    }
    .seasons::before { top: 0; }
    .seasons::after { bottom: 0; }
    .seasons__title {
      color: var(--cream);
      font-size: clamp(2.4rem, 5vw, 4rem);
      margin-bottom: 64px;
      max-width: 14ch;
    }
    .seasons__title em { color: var(--ochre); font-style: italic; font-weight: 300; }
    .seasons__grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0;
    }
    .season {
      padding: 0 32px 0 0;
      border-right: 1px solid rgba(245, 239, 226, 0.15);
    }
    .season:first-child { padding-left: 0; }
    .season:last-child { border-right: none; padding-right: 0; }
    .season__ord {
      display: block;
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.4rem;
      color: var(--moss-pale);
      margin-bottom: 12px;
    }
    .season h3 {
      color: var(--cream);
      font-size: 1.8rem;
      margin-bottom: 16px;
    }
    .season p {
      color: var(--cream-warm);
      opacity: 0.85;
      line-height: 1.6;
      font-size: 0.95rem;
    }
    .season--spring h3 { color: #c8e0a8; }
    .season--summer h3 { color: #f0d97a; }
    .season--autumn h3 { color: #e29265; }
    .season--winter h3 { color: #d9e8f0; }

    /* === JOURNAL PREVIEW === */
    .journal-preview { padding: 80px 24px; }
    .journal-preview__list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 24px;
    }
    .j-card {
      padding: 32px;
      background: var(--cream);
      border: 1px solid rgba(45, 74, 50, 0.1);
      display: flex;
      flex-direction: column;
      gap: 12px;
      transition: transform var(--dur-mid) var(--ease-organic);
    }
    .j-card:hover { transform: translateY(-4px); }
    .j-card[data-season='spring'] { border-top: 3px solid #9bb069; }
    .j-card[data-season='summer'] { border-top: 3px solid var(--ochre); }
    .j-card[data-season='autumn'] { border-top: 3px solid var(--terracotta); }
    .j-card[data-season='winter'] { border-top: 3px solid var(--moss-pale); }

    .j-card__date {
      font-size: 0.72rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--ink-fade);
    }
    .j-card__title {
      font-size: 1.6rem;
      color: var(--moss-deep);
    }
    .j-card__excerpt {
      font-family: var(--font-display);
      font-style: italic;
      color: var(--ink-soft);
      line-height: 1.5;
      flex-grow: 1;
    }
    .j-card__more {
      font-size: 0.78rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--moss-soft);
      margin-top: 8px;
    }

    /* === CTA === */
    .cta { padding: 80px 24px 40px; }
    .cta__inner {
      background: var(--cream-warm);
      padding: clamp(48px, 8vw, 96px);
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    .cta__inner::before, .cta__inner::after {
      content: '';
      position: absolute;
      width: 120px; height: 120px;
      background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><path d='M50,90 Q50,50 50,10 M50,30 Q35,28 30,15 M50,30 Q65,28 70,15 M50,50 Q30,48 25,30 M50,50 Q70,48 75,30 M50,70 Q35,68 30,55 M50,70 Q65,68 70,55' fill='none' stroke='%232d4a32' stroke-width='1' stroke-linecap='round' opacity='0.2'/></svg>");
      background-size: contain;
      background-repeat: no-repeat;
    }
    .cta__inner::before { top: 24px; left: 24px; transform: rotate(-15deg); }
    .cta__inner::after { bottom: 24px; right: 24px; transform: rotate(15deg) scaleX(-1); }
    .cta__inner h2 {
      font-size: clamp(2.4rem, 5vw, 4rem);
      margin: 16px 0 16px;
    }
    .cta__inner h2 em { color: var(--terracotta); font-style: italic; font-weight: 300; }
    .cta__inner p {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.2rem;
      color: var(--ink-soft);
      max-width: 540px;
      margin: 0 auto 32px;
    }
    .cta__btns { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }

    /* responsive */
    @media (max-width: 880px) {
      .hero__metrics { grid-template-columns: repeat(2, 1fr); gap: 32px; }
      .hero__art { display: none; }
      .seasons__grid { grid-template-columns: 1fr 1fr; gap: 24px 0; }
      .season { padding: 0 24px; border-right: none; border-bottom: 1px solid rgba(245, 239, 226, 0.15); padding-bottom: 24px; }
    }
    @media (max-width: 520px) {
      .seasons__grid { grid-template-columns: 1fr; }
    }
  `],
})
export class HomeComponent implements OnInit, AfterViewInit {
  private data = inject(GardenDataService);
  private tr = inject(TranslateService);
  private host = inject(ElementRef<HTMLElement>);

  stats = this.data.getStats();
  featuredPlants = this.data.getPlants().slice(0, 6);
  latestJournal = this.data.getJournal().slice(0, 3);
  standPreview: ShopItem[] = this.data.getShopItems().filter(i => i.availability !== 'sold-out').slice(0, 3);
  servicesPreview: Service[] = this.data.getServices().slice(0, 3);

  today(): string {
    // tr.locale() reads the signal so we recompute when locale changes
    this.tr.locale();
    return this.tr.formatDate(new Date(), { weekday: 'long', day: 'numeric', month: 'long' });
  }

  formatShort(d: string): string {
    return this.tr.formatDate(d, { day: 'numeric', month: 'short', year: 'numeric' });
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    // Scroll-reveal for fade-up elements
    if (typeof IntersectionObserver === 'undefined') return;
    const els = this.host.nativeElement.querySelectorAll('.fade-up');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach((el: Element) => io.observe(el));
  }
}
