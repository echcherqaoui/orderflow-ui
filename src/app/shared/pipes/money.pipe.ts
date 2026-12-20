import { Pipe, PipeTransform } from '@angular/core';

const FORMAT = new Intl.NumberFormat('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

@Pipe({ name: 'money' })
export class MoneyPipe implements PipeTransform {
  transform(cents: number, currency = 'MAD'): string {
    return `${FORMAT.format(cents / 100)} ${currency}`;
  }
}
