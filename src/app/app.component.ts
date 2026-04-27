import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
import { TranslateService } from './core/services/translate.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>
    <main class="app-main">
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>
  `,
  styles: [`
    .app-main {
      min-height: calc(100vh - 200px);
      position: relative;
      z-index: 2;
    }
  `],
})
export class AppComponent implements OnInit {
  private tr = inject(TranslateService);
  title = 'verdant-garden';

  ngOnInit(): void {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = this.tr.locale();
    }
  }
}
