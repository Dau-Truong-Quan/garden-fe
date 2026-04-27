import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-botanical-illustration',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ng-container [ngSwitch]="name">
      <!-- ROSE -->
      <svg *ngSwitchCase="'rose'" viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" [attr.width]="size" [attr.height]="size" class="bot-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M100,30 C70,40 60,75 80,95 C95,110 105,110 120,95 C140,75 130,40 100,30 Z"/>
          <path d="M100,55 C88,55 80,70 90,82 C100,92 110,90 115,80 C120,68 112,55 100,55 Z"/>
          <path d="M95,72 C92,75 95,82 102,80 C108,78 108,70 100,68"/>
          <path d="M100,100 L100,210"/>
          <path d="M100,140 C115,135 130,138 138,148"/>
          <path d="M138,148 C145,140 148,128 144,118 C155,124 160,140 152,152 C145,162 134,160 138,148Z" fill="currentColor" fill-opacity="0.08"/>
          <path d="M100,170 C82,166 68,170 60,182"/>
          <path d="M60,182 C52,174 50,160 56,150 C46,158 42,172 50,184 C56,194 68,194 60,182Z" fill="currentColor" fill-opacity="0.08"/>
          <path d="M100,200 C115,200 122,192 122,182"/>
          <path d="M95,40 L97,33"/><path d="M105,40 L107,32"/><path d="M88,55 L82,50"/><path d="M115,58 L122,52"/>
        </g>
      </svg>

      <!-- LAVENDER -->
      <svg *ngSwitchCase="'lavender'" viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" [attr.width]="size" [attr.height]="size" class="bot-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round">
          <path d="M70,220 L82,90"/>
          <path d="M100,222 L100,70"/>
          <path d="M130,220 L118,90"/>
          <g fill="currentColor" fill-opacity="0.5" stroke="none">
            <ellipse cx="82" cy="90" rx="3" ry="5"/><ellipse cx="78" cy="100" rx="3" ry="5"/><ellipse cx="86" cy="100" rx="3" ry="5"/>
            <ellipse cx="80" cy="112" rx="3" ry="5"/><ellipse cx="86" cy="123" rx="3" ry="5"/><ellipse cx="78" cy="123" rx="3" ry="5"/>
          </g>
          <g fill="currentColor" fill-opacity="0.6" stroke="none">
            <ellipse cx="100" cy="68" rx="3.5" ry="6"/><ellipse cx="95" cy="80" rx="3" ry="5"/><ellipse cx="105" cy="80" rx="3" ry="5"/>
            <ellipse cx="100" cy="92" rx="3.5" ry="5.5"/><ellipse cx="95" cy="105" rx="3" ry="5"/><ellipse cx="105" cy="105" rx="3" ry="5"/>
          </g>
          <g fill="currentColor" fill-opacity="0.5" stroke="none">
            <ellipse cx="118" cy="90" rx="3" ry="5"/><ellipse cx="114" cy="100" rx="3" ry="5"/><ellipse cx="122" cy="100" rx="3" ry="5"/>
            <ellipse cx="120" cy="112" rx="3" ry="5"/><ellipse cx="114" cy="123" rx="3" ry="5"/><ellipse cx="122" cy="123" rx="3" ry="5"/>
          </g>
          <path d="M75,160 L65,170"/><path d="M85,180 L77,188"/><path d="M115,165 L125,172"/><path d="M122,190 L130,196"/>
        </g>
      </svg>

      <!-- MAPLE LEAF -->
      <svg *ngSwitchCase="'maple'" viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" [attr.width]="size" [attr.height]="size" class="bot-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M100,40 L106,70 L130,55 L120,82 L150,82 L128,100 L155,118 L120,120 L132,150 L102,135 L100,170 L98,135 L68,150 L80,120 L45,118 L72,100 L50,82 L80,82 L70,55 L94,70 Z"
                fill="currentColor" fill-opacity="0.08"/>
          <path d="M100,135 L100,220"/>
          <path d="M100,40 L100,135 M100,135 L130,55 M100,135 L70,55 M100,135 L150,82 M100,135 L50,82 M100,135 L155,118 M100,135 L45,118"/>
        </g>
      </svg>

      <!-- THYME -->
      <svg *ngSwitchCase="'thyme'" viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" [attr.width]="size" [attr.height]="size" class="bot-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round">
          <path d="M100,220 C100,180 90,140 75,110 C60,80 55,55 65,30"/>
          <path d="M100,220 C100,185 110,150 122,125 C135,98 138,75 130,50"/>
          <g fill="currentColor" fill-opacity="0.4" stroke="none">
            <ellipse cx="68" cy="40" rx="6" ry="3" transform="rotate(-30 68 40)"/>
            <ellipse cx="74" cy="60" rx="5" ry="2.5" transform="rotate(-20 74 60)"/>
            <ellipse cx="82" cy="80" rx="5" ry="2.5" transform="rotate(-15 82 80)"/>
            <ellipse cx="92" cy="100" rx="5" ry="2.5" transform="rotate(-10 92 100)"/>
            <ellipse cx="98" cy="125" rx="5" ry="2.5"/>
            <ellipse cx="128" cy="60" rx="6" ry="3" transform="rotate(35 128 60)"/>
            <ellipse cx="124" cy="80" rx="5" ry="2.5" transform="rotate(20 124 80)"/>
            <ellipse cx="120" cy="100" rx="5" ry="2.5" transform="rotate(15 120 100)"/>
            <ellipse cx="112" cy="120" rx="5" ry="2.5" transform="rotate(10 112 120)"/>
          </g>
        </g>
      </svg>

      <!-- PHILODENDRON / heart leaf -->
      <svg *ngSwitchCase="'philo'" viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" [attr.width]="size" [attr.height]="size" class="bot-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M100,225 C100,180 70,140 50,90"/>
          <path d="M70,140 C50,150 35,140 30,120"/>
          <path d="M30,120 C25,100 30,75 50,70 C70,65 85,80 80,100 C76,118 50,130 30,120 Z" fill="currentColor" fill-opacity="0.1"/>
          <path d="M100,180 C140,170 165,150 170,120"/>
          <path d="M170,120 C190,118 195,90 180,75 C165,60 140,68 130,85 C120,105 145,128 170,120 Z" fill="currentColor" fill-opacity="0.1"/>
          <path d="M100,140 C110,120 125,105 145,100"/>
          <path d="M145,100 C158,92 160,72 148,62 C135,52 115,60 110,75 C106,90 125,108 145,100 Z" fill="currentColor" fill-opacity="0.1"/>
        </g>
      </svg>

      <!-- FOXGLOVE -->
      <svg *ngSwitchCase="'foxglove'" viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" [attr.width]="size" [attr.height]="size" class="bot-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round">
          <path d="M100,225 L100,40"/>
          <g fill="currentColor" fill-opacity="0.18">
            <path d="M100,55 C92,55 88,62 90,72 C92,80 100,82 100,72 C108,82 110,72 108,62 C108,57 105,55 100,55Z"/>
            <path d="M105,75 C115,77 122,85 120,95 C118,103 105,103 102,93 Z"/>
            <path d="M82,82 C72,84 68,94 72,102 C75,108 88,108 90,98 Z"/>
            <path d="M108,105 C120,108 128,118 124,130 C120,140 105,138 102,128 Z"/>
            <path d="M82,112 C70,116 64,128 70,138 C76,146 90,144 92,134 Z"/>
            <path d="M105,140 C118,144 124,156 118,166 C112,174 100,170 100,160 Z"/>
            <path d="M82,148 C72,154 68,166 76,174 C84,180 96,176 96,166 Z"/>
          </g>
          <g stroke-width="0.8">
            <path d="M70,200 C50,196 40,180 38,160 M70,200 C50,205 35,200 30,185"/>
            <path d="M130,210 C145,205 155,192 158,175"/>
          </g>
        </g>
      </svg>

      <!-- HOSTA -->
      <svg *ngSwitchCase="'hosta'" viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" [attr.width]="size" [attr.height]="size" class="bot-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">
          <path d="M100,200 C50,190 30,150 50,90 C70,40 90,30 100,30 C110,30 130,40 150,90 C170,150 150,190 100,200 Z" fill="currentColor" fill-opacity="0.08"/>
          <path d="M100,30 L100,200"/>
          <path d="M85,50 C70,80 60,130 80,180"/>
          <path d="M115,50 C130,80 140,130 120,180"/>
          <path d="M70,90 C55,120 55,160 75,190"/>
          <path d="M130,90 C145,120 145,160 125,190"/>
        </g>
      </svg>

      <!-- TOMATO -->
      <svg *ngSwitchCase="'tomato'" viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" [attr.width]="size" [attr.height]="size" class="bot-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="100" cy="140" r="55" fill="currentColor" fill-opacity="0.1"/>
          <path d="M75,100 L72,80 M100,90 L100,68 M125,100 L130,82 M85,90 L80,72 M115,90 L120,72"/>
          <path d="M75,100 C82,95 90,93 100,93 C110,93 118,95 125,100"/>
          <path d="M100,68 C92,65 88,58 92,52 M100,68 C108,65 112,58 108,52"/>
          <path d="M50,160 C60,170 70,175 80,175"/>
          <path d="M150,160 C140,170 130,175 120,175"/>
        </g>
      </svg>

      <!-- ECHEVERIA -->
      <svg *ngSwitchCase="'echeveria'" viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" [attr.width]="size" [attr.height]="size" class="bot-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">
          <ellipse cx="100" cy="120" rx="8" ry="10"/>
          <path d="M100,120 m-22,-3 c-2,-12 5,-22 22,-22 c17,0 24,10 22,22 c-1,8 -10,12 -22,12 c-12,0 -21,-4 -22,-12Z" fill="currentColor" fill-opacity="0.1"/>
          <path d="M100,120 m-40,-5 c-3,-20 12,-38 40,-38 c28,0 43,18 40,38 c-2,15 -18,22 -40,22 c-22,0 -38,-7 -40,-22Z" fill="currentColor" fill-opacity="0.08"/>
          <path d="M100,120 m-60,-8 c-4,-30 18,-55 60,-55 c42,0 64,25 60,55 c-3,22 -28,30 -60,30 c-32,0 -57,-8 -60,-30Z" fill="currentColor" fill-opacity="0.06"/>
          <path d="M55,175 L55,210 L145,210 L145,175 Z" fill="currentColor" fill-opacity="0.15"/>
          <path d="M55,175 L145,175"/>
        </g>
      </svg>

      <!-- generic fern (fallback) -->
      <svg *ngSwitchDefault viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" [attr.width]="size" [attr.height]="size" class="bot-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round">
          <path d="M100,225 Q100,150 100,30"/>
          <g fill="currentColor" fill-opacity="0.3" stroke="none">
            <ellipse cx="80" cy="60" rx="14" ry="6" transform="rotate(-30 80 60)"/>
            <ellipse cx="120" cy="70" rx="14" ry="6" transform="rotate(30 120 70)"/>
            <ellipse cx="76" cy="90" rx="16" ry="6" transform="rotate(-25 76 90)"/>
            <ellipse cx="124" cy="100" rx="16" ry="6" transform="rotate(25 124 100)"/>
            <ellipse cx="74" cy="125" rx="18" ry="7" transform="rotate(-20 74 125)"/>
            <ellipse cx="126" cy="135" rx="18" ry="7" transform="rotate(20 126 135)"/>
            <ellipse cx="78" cy="160" rx="16" ry="6" transform="rotate(-15 78 160)"/>
            <ellipse cx="122" cy="170" rx="16" ry="6" transform="rotate(15 122 170)"/>
          </g>
        </g>
      </svg>
    </ng-container>
  `,
  styles: [`
    :host { display: inline-block; line-height: 0; }
    .bot-svg { display: block; }
  `],
})
export class BotanicalIllustrationComponent {
  @Input() name = 'fern';
  @Input() size: number | string = 120;
}
