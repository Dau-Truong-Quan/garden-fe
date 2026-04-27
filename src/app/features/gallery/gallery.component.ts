import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GardenDataService } from '../../core/services/garden-data.service';
import { TPipe, LocPipe } from '../../shared/pipes/t.pipe';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, TPipe, LocPipe],
  template: `
    <header class="head">
      <div class="container">
        <span class="eyebrow">{{ 'gallery.head.eyebrow' | t }}</span>
        <h1>{{ 'gallery.head.title.l' | t }} <em>{{ 'gallery.head.title.r' | t }}</em></h1>
        <p class="head__sub">{{ 'gallery.head.sub' | t }}</p>
      </div>
    </header>

    <div class="container ctrl">
      <div class="filters">
        <button class="chip" [class.active]="filter() === 'all'" (click)="filter.set('all')">{{ 'common.allSeasons' | t }}</button>
        @for (s of seasons; track s) {
          <button class="chip" [class.active]="filter() === s" (click)="filter.set(s)">{{ ('common.' + s) | t }}</button>
        }
      </div>
    </div>

    <section class="masonry container">
      @for (img of visible(); track img.id; let i = $index) {
        <button
          class="frame"
          [attr.data-ratio]="img.ratio"
          (click)="open(img.id)"
          [style.--c1]="img.palette[0]"
          [style.--c2]="img.palette[1]"
          [style.animation-delay.ms]="i * 60">
          <div class="frame__image">
            <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <linearGradient [id]="'g-' + img.id" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" [attr.stop-color]="img.palette[0]"/>
                  <stop offset="1" [attr.stop-color]="img.palette[1]"/>
                </linearGradient>
              </defs>
              <rect width="400" height="500" [attr.fill]="'url(#g-' + img.id + ')'"/>
              <g opacity="0.4" stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(200,250)">
                <path d="M0,180 L0,-100"/>
                <path d="M-60,-40 C-90,-30 -110,-60 -100,-90 C-70,-100 -40,-70 -60,-40 Z" fill="currentColor" fill-opacity="0.15"/>
                <path d="M50,-60 C80,-50 100,-80 90,-110 C60,-120 30,-90 50,-60 Z" fill="currentColor" fill-opacity="0.15"/>
                <path d="M-40,30 C-70,40 -90,10 -80,-20 C-50,-30 -20,0 -40,30 Z" fill="currentColor" fill-opacity="0.12"/>
              </g>
            </svg>
          </div>
          <div class="frame__overlay">
            <span class="frame__season">{{ ('common.' + img.season) | t }} · {{ img.year }}</span>
            <span class="frame__caption">{{ img | loc : 'caption' }}</span>
          </div>
        </button>
      }
    </section>

    @if (current()) {
      <div class="lightbox" (click)="close()">
        <button class="lightbox__close" [attr.aria-label]="'gallery.close' | t">×</button>
        <figure (click)="$event.stopPropagation()">
          <div class="lightbox__img" [style.--c1]="current()!.palette[0]" [style.--c2]="current()!.palette[1]">
            <svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <linearGradient [id]="'gl-' + current()!.id" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" [attr.stop-color]="current()!.palette[0]"/>
                  <stop offset="1" [attr.stop-color]="current()!.palette[1]"/>
                </linearGradient>
              </defs>
              <rect width="600" height="700" [attr.fill]="'url(#gl-' + current()!.id + ')'"/>
              <g opacity="0.35" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round" transform="translate(300,350)">
                <path d="M0,250 L0,-150"/>
                <path d="M-90,-60 C-130,-50 -160,-90 -150,-130 C-110,-140 -70,-100 -90,-60 Z" fill="white" fill-opacity="0.18"/>
                <path d="M80,-100 C120,-90 150,-130 140,-170 C100,-180 60,-140 80,-100 Z" fill="white" fill-opacity="0.18"/>
              </g>
            </svg>
          </div>
          <figcaption>
            <span class="eyebrow">{{ ('common.' + current()!.season) | t }} · {{ current()!.year }}</span>
            <p>{{ current()! | loc : 'caption' }}</p>
          </figcaption>
        </figure>
      </div>
    }
  `,
  styles: [`
    :host { display: block; }
    .head { padding: 96px 0 48px; }
    .head h1 { font-size: clamp(3rem, 7vw, 5.6rem); margin: 16px 0; line-height: 1; }
    .head h1 em { color: var(--terracotta); font-style: italic; font-weight: 300; }
    .head__sub { font-family: var(--font-display); font-style: italic; font-size: 1.2rem; color: var(--ink-soft); }

    .ctrl { padding: 24px; }
    .filters { display: flex; flex-wrap: wrap; gap: 8px; }
    .chip {
      padding: 8px 16px;
      font-size: 0.78rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      border: 1px solid rgba(45, 74, 50, 0.25);
      background: transparent;
      color: var(--ink-soft);
      cursor: pointer;
      transition: all var(--dur-quick);
    }
    .chip:hover { border-color: var(--moss-deep); color: var(--moss-deep); }
    .chip.active { background: var(--moss-deep); border-color: var(--moss-deep); color: var(--cream); }

    .masonry {
      padding: 24px 24px 96px;
      column-count: 3;
      column-gap: 16px;
    }
    @media (max-width: 880px) { .masonry { column-count: 2; } }
    @media (max-width: 540px) { .masonry { column-count: 1; } }

    .frame {
      width: 100%;
      margin-bottom: 16px;
      break-inside: avoid;
      position: relative;
      cursor: pointer;
      background: transparent;
      padding: 0;
      border: none;
      display: block;
      overflow: hidden;
      animation: frameIn 0.7s var(--ease-organic) both;
      color: white;
    }
    @keyframes frameIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .frame[data-ratio='portrait'] { aspect-ratio: 4/5; }
    .frame[data-ratio='landscape'] { aspect-ratio: 5/4; }
    .frame[data-ratio='square'] { aspect-ratio: 1/1; }

    .frame__image {
      position: absolute;
      inset: 0;
      transition: transform 1.2s var(--ease-organic);
    }
    .frame__image svg { width: 100%; height: 100%; display: block; }
    .frame:hover .frame__image { transform: scale(1.04); }

    .frame__overlay {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 24px;
      background: linear-gradient(to top, rgba(26, 46, 31, 0.85) 0%, rgba(26, 46, 31, 0) 60%);
      opacity: 0;
      transition: opacity var(--dur-mid) var(--ease-organic);
      text-align: left;
      color: var(--cream);
    }
    .frame:hover .frame__overlay { opacity: 1; }
    .frame__season {
      font-size: 0.7rem;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: var(--moss-pale);
      margin-bottom: 6px;
    }
    .frame__caption {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.15rem;
      line-height: 1.3;
    }

    /* Lightbox */
    .lightbox {
      position: fixed;
      inset: 0;
      background: rgba(26, 24, 20, 0.92);
      backdrop-filter: blur(4px);
      z-index: 1000;
      display: grid;
      place-items: center;
      padding: 48px 24px;
      animation: fade 0.3s ease;
    }
    @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
    .lightbox__close {
      position: absolute;
      top: 24px; right: 32px;
      font-size: 2rem;
      color: var(--cream);
      width: 48px; height: 48px;
      border-radius: 50%;
      transition: background var(--dur-quick);
    }
    .lightbox__close:hover { background: rgba(245, 239, 226, 0.1); }
    figure {
      max-width: 720px;
      width: 100%;
      cursor: default;
    }
    .lightbox__img {
      aspect-ratio: 4/5;
      overflow: hidden;
    }
    .lightbox__img svg { width: 100%; height: 100%; }
    figcaption {
      padding: 24px 0;
      color: var(--cream);
      text-align: center;
    }
    figcaption .eyebrow { color: var(--moss-pale); display: block; margin-bottom: 12px; }
    figcaption p { font-family: var(--font-display); font-style: italic; font-size: 1.4rem; }
  `],
})
export class GalleryComponent {
  private data = inject(GardenDataService);
  private allImages = this.data.getGallery();

  filter = signal<string>('all');
  currentId = signal<string | null>(null);

  seasons = ['spring', 'summer', 'autumn', 'winter'];

  visible = computed(() => {
    const f = this.filter();
    return f === 'all' ? this.allImages : this.allImages.filter(i => i.season === f);
  });

  current = computed(() => {
    const id = this.currentId();
    return id ? this.allImages.find(i => i.id === id) ?? null : null;
  });

  open(id: string) { this.currentId.set(id); }
  close() { this.currentId.set(null); }
}
