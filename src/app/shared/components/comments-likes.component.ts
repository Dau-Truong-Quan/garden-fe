import { Component, Input, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GardenDataService } from '../../core/services/garden-data.service';
import { TranslateService } from '../../core/services/translate.service';
import { TPipe } from '../pipes/t.pipe';

@Component({
  selector: 'app-comments-likes',
  standalone: true,
  imports: [CommonModule, FormsModule, TPipe],
  template: `
    <section class="reactions" [attr.aria-label]="'Reactions for ' + targetLabel">
      <div class="reactions__bar">
        <button
          type="button"
          class="like-btn"
          [class.liked]="liked()"
          (click)="toggleLike()"
          [attr.aria-pressed]="liked()"
          [attr.aria-label]="(liked() ? 'reactions.unlike' : 'reactions.likeAria') | t"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M12 21s-7.5-4.5-9.5-9.2C1 8.4 3.4 5 6.8 5c1.9 0 3.5 1 4.2 2.5h2C13.7 6 15.3 5 17.2 5 20.6 5 23 8.4 21.5 11.8 19.5 16.5 12 21 12 21z"
                  fill="currentColor" stroke="currentColor" stroke-width="1.4"
                  stroke-linejoin="round"/>
          </svg>
          <span class="like-count">{{ data.likeCount(targetId) }}</span>
          <span class="like-word">{{ (liked() ? 'reactions.liked' : 'reactions.like') | t }}</span>
        </button>

        <button type="button" class="comment-jump" (click)="focusForm()">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <path d="M21 15a3 3 0 0 1-3 3H8l-5 4V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3z"/>
          </svg>
          <span>{{ data.commentCount(targetId) }} {{ (data.commentCount(targetId) === 1 ? 'reactions.notes.singular' : 'reactions.notes.plural') | t }}</span>
        </button>
      </div>

      <ol class="comments-list" *ngIf="comments().length > 0">
        @for (c of comments(); track c.id) {
          <li class="comment">
            <p class="comment__head">
              <span class="comment__author">{{ c.author }}</span>
              <span class="comment__dot">·</span>
              <span class="comment__when">{{ relative(c.postedAt) }}</span>
            </p>
            <p class="comment__body">{{ c.body }}</p>
          </li>
        }
      </ol>

      <p class="empty" *ngIf="comments().length === 0">
        {{ 'reactions.empty' | t }}
      </p>

      <form class="comment-form" (ngSubmit)="submit()" #f="ngForm">
        <p class="form-eyebrow">{{ 'reactions.form.eyebrow' | t }}</p>
        <div class="form-row">
          <label>
            <span class="lbl">{{ 'reactions.form.name' | t }}</span>
            <input
              type="text"
              name="author"
              [(ngModel)]="author"
              [placeholder]="'reactions.form.name.placeholder' | t"
              maxlength="40"
              autocomplete="name"
            />
          </label>
        </div>
        <div class="form-row">
          <label>
            <span class="lbl">{{ 'reactions.form.note' | t }}</span>
            <textarea
              #ta
              name="body"
              [(ngModel)]="body"
              [placeholder]="'reactions.form.note.placeholder' | t"
              rows="3"
              maxlength="600"
              required
            ></textarea>
          </label>
        </div>
        <div class="form-foot">
          <span class="counter" [class.full]="body.length > 540">{{ body.length }} / 600</span>
          <button type="submit" class="btn btn-filled" [disabled]="!canSubmit()">
            {{ 'reactions.form.submit' | t }}
          </button>
        </div>
        <p class="just-posted" *ngIf="justPosted()">{{ 'reactions.form.thanks' | t }}</p>
      </form>
    </section>
  `,
  styles: [`
    :host { display: block; }
    .reactions {
      margin-top: var(--s-6);
      padding-top: var(--s-5);
      border-top: 1px dashed var(--cream-deep);
      font-family: var(--font-body);
    }
    .reactions__bar {
      display: flex;
      align-items: center;
      gap: var(--s-3);
      flex-wrap: wrap;
      margin-bottom: var(--s-4);
    }
    .like-btn, .comment-jump {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      border: 1px solid var(--cream-deep);
      background: var(--paper);
      color: var(--ink-soft);
      border-radius: 999px;
      font-size: 0.82rem;
      letter-spacing: 0.06em;
      cursor: pointer;
      transition: all var(--dur-quick) var(--ease-organic);
    }
    .like-btn { color: var(--moss-soft); }
    .like-btn:hover { color: var(--terracotta); border-color: var(--terracotta); }
    .like-btn.liked {
      color: var(--terracotta);
      border-color: var(--terracotta);
      background: rgba(184, 89, 58, 0.08);
    }
    .like-btn svg { transition: transform var(--dur-quick) var(--ease-organic); }
    .like-btn.liked svg { transform: scale(1.12); }
    .like-count { font-variant-numeric: tabular-nums; font-weight: 400; color: var(--moss-deep); }
    .like-word { text-transform: uppercase; letter-spacing: 0.18em; font-size: 0.7rem; color: var(--ink-fade); }
    .like-btn.liked .like-word { color: var(--terracotta); }

    .comment-jump:hover {
      color: var(--moss-deep);
      border-color: var(--moss-soft);
    }

    .comments-list {
      list-style: none;
      padding: 0;
      margin: 0 0 var(--s-4);
      display: flex;
      flex-direction: column;
      gap: var(--s-3);
    }
    .comment {
      padding: var(--s-3) var(--s-4);
      background: var(--cream);
      border-left: 2px solid var(--moss-soft);
    }
    .comment__head {
      font-size: 0.78rem;
      color: var(--ink-fade);
      letter-spacing: 0.04em;
      margin: 0 0 6px;
    }
    .comment__author {
      font-family: var(--font-display);
      font-style: italic;
      color: var(--moss-deep);
      font-size: 0.95rem;
    }
    .comment__dot { margin: 0 8px; opacity: 0.5; }
    .comment__body {
      font-family: var(--font-display);
      font-size: 1.05rem;
      line-height: 1.55;
      color: var(--ink-soft);
      margin: 0;
    }

    .empty {
      font-family: var(--font-display);
      font-style: italic;
      color: var(--ink-fade);
      margin: 0 0 var(--s-4);
    }

    .comment-form {
      background: var(--cream-warm);
      padding: var(--s-4) var(--s-4) var(--s-3);
      border: 1px solid var(--cream-deep);
    }
    .form-eyebrow {
      font-size: 0.7rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--moss-soft);
      margin: 0 0 var(--s-3);
    }
    .form-row { margin-bottom: var(--s-3); }
    .form-row label { display: block; }
    .lbl {
      display: block;
      font-size: 0.7rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--ink-fade);
      margin-bottom: 6px;
    }
    .form-row input, .form-row textarea {
      width: 100%;
      font: inherit;
      padding: 10px 0;
      background: transparent;
      border: none;
      border-bottom: 1px solid var(--moss-soft);
      color: var(--ink);
      resize: vertical;
      transition: border-color var(--dur-quick) var(--ease-organic);
    }
    .form-row input:focus, .form-row textarea:focus {
      outline: none;
      border-bottom-color: var(--moss-deep);
    }
    .form-foot {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: var(--s-3);
      flex-wrap: wrap;
    }
    .counter {
      font-size: 0.72rem;
      letter-spacing: 0.12em;
      color: var(--ink-fade);
      font-variant-numeric: tabular-nums;
    }
    .counter.full { color: var(--terracotta); }
    .btn {
      font-family: var(--font-body);
      font-size: 0.78rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      padding: 12px 28px;
      border: 1px solid var(--moss-deep);
      color: var(--moss-deep);
      background: transparent;
      cursor: pointer;
      transition: all var(--dur-quick) var(--ease-organic);
    }
    .btn:hover { background: var(--moss-deep); color: var(--cream); }
    .btn.btn-filled {
      background: var(--moss-deep);
      color: var(--cream);
    }
    .btn.btn-filled:hover { background: var(--moss-mid); }
    .btn[disabled] { opacity: 0.5; cursor: not-allowed; }
    .just-posted {
      margin: var(--s-3) 0 0;
      font-family: var(--font-hand);
      color: var(--moss-deep);
      font-size: 1.2rem;
    }
  `],
})
export class CommentsLikesComponent {
  @Input({ required: true }) targetId!: string;
  @Input() targetLabel = 'this post';

  protected data = inject(GardenDataService);
  private tr = inject(TranslateService);

  author = '';
  body = '';
  justPosted = signal(false);

  liked = computed(() => this.data.hasLiked(this.targetId));
  comments = computed(() => this.data.getComments(this.targetId));

  toggleLike(): void {
    this.data.toggleLike(this.targetId);
  }

  canSubmit(): boolean {
    return this.body.trim().length >= 2;
  }

  focusForm(): void {
    if (typeof document === 'undefined') return;
    const el = document.querySelector<HTMLTextAreaElement>(`[name="body"]`);
    el?.focus();
  }

  submit(): void {
    if (!this.canSubmit()) return;
    const author = this.author.trim() || this.tr.t('reactions.anonymous');
    this.data.addComment(this.targetId, author, this.body);
    this.body = '';
    this.justPosted.set(true);
    setTimeout(() => this.justPosted.set(false), 3000);
  }

  relative(iso: string): string {
    this.tr.locale();
    const then = new Date(iso).getTime();
    const now = Date.now();
    const diff = Math.max(0, now - then);
    const m = Math.floor(diff / 60000);
    if (m < 1) return this.tr.t('reactions.relative.justNow');
    if (m < 60) return this.tr.t('reactions.relative.minutes', { n: m });
    const h = Math.floor(m / 60);
    if (h < 24) return this.tr.t('reactions.relative.hours', { n: h });
    const d = Math.floor(h / 24);
    if (d < 14) return this.tr.t(d === 1 ? 'reactions.relative.days.singular' : 'reactions.relative.days.plural', { n: d });
    return this.tr.formatDate(iso, { day: 'numeric', month: 'short', year: 'numeric' });
  }
}
