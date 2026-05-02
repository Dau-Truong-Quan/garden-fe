import { Component, HostListener, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ProfileService } from '../../core/services/profile.service';
import { TPipe } from '../../shared/pipes/t.pipe';
import { LangSwitchComponent } from '../../shared/components/lang-switch.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, TPipe, LangSwitchComponent],
  template: `
    <header class="hd" [class.scrolled]="scrolled()">
      <div class="hd__inner">
        <a routerLink="/" class="hd__brand" aria-label="Verdant home">
          <svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true">
            <g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
              <path d="M20,34 L20,8"/>
              <path d="M20,18 C12,16 8,10 10,4 C16,6 22,12 20,18 Z" fill="currentColor" fill-opacity="0.15"/>
              <path d="M20,24 C28,22 32,16 30,10 C24,12 18,18 20,24 Z" fill="currentColor" fill-opacity="0.15"/>
            </g>
          </svg>
          <span class="hd__brand-text">
            <span class="hd__brand-name">Verdant</span>
            <span class="hd__brand-tag">{{ 'nav.brand.tag' | t }}</span>
          </span>
        </a>

        <nav class="hd__nav" [class.open]="menuOpen()" aria-label="Primary">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" (click)="closeMenu()">{{ 'nav.home' | t }}</a>
          <a routerLink="/shop" routerLinkActive="active" (click)="closeMenu()">{{ 'nav.stand' | t }}</a>
          <a routerLink="/services" routerLinkActive="active" (click)="closeMenu()">{{ 'nav.services' | t }}</a>
          <a routerLink="/plants" routerLinkActive="active" (click)="closeMenu()">{{ 'nav.plants' | t }}</a>
          <a routerLink="/gallery" routerLinkActive="active" (click)="closeMenu()">{{ 'nav.gallery' | t }}</a>
          <a routerLink="/journal" routerLinkActive="active" (click)="closeMenu()">{{ 'nav.journal' | t }}</a>
          <a routerLink="/about" routerLinkActive="active" (click)="closeMenu()">{{ 'nav.about' | t }}</a>
          <a routerLink="/contact" routerLinkActive="active" (click)="closeMenu()">{{ 'nav.contact' | t }}</a>
        </nav>

        <div class="hd__cta">
          <app-lang-switch />
          @if (auth.isAuthenticated()) {
            <a routerLink="/dashboard" class="hd__user" [title]="'nav.dashboard' | t">
              <span class="hd__avatar" [class.hd__avatar--img]="avatarUrl()">
                @if (avatarUrl(); as src) {
                  <img [src]="src" alt="" />
                } @else {
                  {{ initial() }}
                }
              </span>
              <span class="hd__user-name">{{ auth.user()?.name }}</span>
            </a>
            <button class="hd__signout" (click)="signOut()">{{ 'common.signOut' | t }}</button>
          } @else {
            <a routerLink="/login" class="hd__signin">{{ 'common.signIn' | t }}</a>
            <a routerLink="/register" class="btn btn-filled hd__join">{{ 'common.join' | t }}</a>
          }
          <button class="hd__menu" (click)="toggleMenu()" [attr.aria-expanded]="menuOpen()" [attr.aria-label]="'nav.menuToggle' | t">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .hd {
      position: sticky; top: 0; z-index: 100;
      backdrop-filter: blur(8px) saturate(1.1);
      background: rgba(250, 246, 236, 0.78);
      border-bottom: 1px solid transparent;
      transition: border-color var(--dur-mid) var(--ease-organic), background var(--dur-mid) var(--ease-organic);
    }
    .hd.scrolled {
      background: rgba(250, 246, 236, 0.94);
      border-bottom-color: rgba(45, 74, 50, 0.12);
    }
    .hd__inner {
      max-width: var(--max-w);
      margin: 0 auto;
      padding: 18px 24px;
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: center;
      gap: 32px;
    }
    .hd__brand {
      display: flex; align-items: center; gap: 12px;
      color: var(--moss-deep);
    }
    .hd__brand-text { display: flex; flex-direction: column; line-height: 1; }
    .hd__brand-name {
      font-family: var(--font-display);
      font-size: 1.6rem;
      font-weight: 500;
      letter-spacing: 0.01em;
    }
    .hd__brand-tag {
      font-size: 0.62rem;
      letter-spacing: 0.32em;
      text-transform: uppercase;
      color: var(--moss-soft);
      margin-top: 4px;
    }
    .hd__nav {
      display: flex; justify-content: center; gap: 28px;
      flex-wrap: wrap;
    }
    .hd__nav a {
      font-size: 0.78rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--ink-soft);
      position: relative;
      padding: 6px 2px;
      transition: color var(--dur-quick) var(--ease-organic);
    }
    .hd__nav a::after {
      content: '';
      position: absolute;
      left: 0; right: 0; bottom: 0;
      height: 1px;
      background: var(--moss-deep);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform var(--dur-mid) var(--ease-organic);
    }
    .hd__nav a:hover, .hd__nav a.active { color: var(--moss-deep); }
    .hd__nav a:hover::after, .hd__nav a.active::after { transform: scaleX(1); }

    .hd__cta { display: flex; align-items: center; gap: 16px; }

    .hd__signin {
      font-size: 0.78rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--moss-deep);
    }
    .hd__signin:hover { text-decoration: underline; text-underline-offset: 4px; }

    .hd__join { padding: 10px 20px; font-size: 0.7rem; }

    .hd__user {
      display: flex; align-items: center; gap: 10px;
      color: var(--moss-deep);
      font-family: var(--font-display);
      font-style: italic;
    }
    .hd__avatar {
      width: 36px; height: 36px;
      border-radius: 50% 0 50% 0;
      background: var(--moss-deep);
      color: var(--cream);
      display: grid; place-items: center;
      font-family: var(--font-body);
      font-size: 0.85rem;
      font-weight: 400;
      font-style: normal;
      overflow: hidden;
    }
    .hd__avatar--img { border-radius: 50%; }
    .hd__avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .hd__signout {
      font-size: 0.7rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--ink-fade);
    }
    .hd__signout:hover { color: var(--terracotta); }

    .hd__menu {
      display: none;
      flex-direction: column; gap: 5px;
      padding: 8px;
    }
    .hd__menu span {
      width: 22px; height: 1.4px;
      background: var(--moss-deep);
      transition: transform var(--dur-quick) var(--ease-organic);
    }

    @media (max-width: 880px) {
      .hd__inner { grid-template-columns: auto 1fr auto; gap: 16px; }
      .hd__nav {
        position: absolute;
        top: 100%; left: 0; right: 0;
        background: var(--paper);
        flex-direction: column;
        gap: 0;
        padding: 8px 24px 24px;
        border-bottom: 1px solid rgba(45, 74, 50, 0.12);
        opacity: 0;
        pointer-events: none;
        transform: translateY(-8px);
        transition: opacity var(--dur-quick), transform var(--dur-mid) var(--ease-organic);
      }
      .hd__nav.open { opacity: 1; pointer-events: auto; transform: translateY(0); }
      .hd__nav a {
        padding: 16px 0;
        border-bottom: 1px solid rgba(45, 74, 50, 0.06);
      }
      .hd__menu { display: flex; }
      .hd__signin, .hd__user-name, .hd__brand-tag { display: none; }
      .hd__join { display: none; }
    }
  `],
})
export class HeaderComponent {
  protected auth = inject(AuthService);
  private router = inject(Router);
  private profile = inject(ProfileService);

  scrolled = signal(false);
  menuOpen = signal(false);

  avatarUrl = computed(() => {
    const u = this.auth.user();
    if (!u) return null;
    return this.profile.resolveAvatarUrl({
      avatarUrl: u.avatarUrl ?? null,
      avatarFileId: u.avatarFileId ?? null,
    });
  });

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 12);
  }

  toggleMenu() { this.menuOpen.update(v => !v); }
  closeMenu() { this.menuOpen.set(false); }

  initial() {
    const n = this.auth.user()?.name ?? '';
    return n.charAt(0).toUpperCase() || '·';
  }

  signOut() {
    this.auth.logout();
    this.router.navigateByUrl('/');
  }
}
