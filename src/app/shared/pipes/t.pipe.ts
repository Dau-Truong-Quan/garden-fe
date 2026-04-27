import { Pipe, PipeTransform, inject } from '@angular/core';
import { TranslateService } from '../../core/services/translate.service';

@Pipe({ name: 't', standalone: true, pure: false })
export class TPipe implements PipeTransform {
  private tr = inject(TranslateService);

  transform(key: string, params?: Record<string, string | number>): string {
    // Read the locale signal so Angular tracks dependency.
    this.tr.locale();
    return this.tr.t(key, params);
  }
}

@Pipe({ name: 'loc', standalone: true, pure: false })
export class LocPipe implements PipeTransform {
  private tr = inject(TranslateService);

  transform(item: Record<string, any> | null | undefined, field: string): string {
    this.tr.locale();
    return this.tr.loc(item, field);
  }
}

@Pipe({ name: 'locDate', standalone: true, pure: false })
export class LocDatePipe implements PipeTransform {
  private tr = inject(TranslateService);

  transform(value: string | Date | null | undefined, opts?: Intl.DateTimeFormatOptions): string {
    if (value == null) return '';
    this.tr.locale();
    return this.tr.formatDate(value, opts);
  }
}
