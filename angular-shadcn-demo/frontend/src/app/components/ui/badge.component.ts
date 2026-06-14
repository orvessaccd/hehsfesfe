import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

type BadgeVariant = 'default' | 'secondary' | 'destructive' | 'outline';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `<span [class]="'badge badge--' + variant + ' ' + className"><ng-content /></span>`,
})
export class BadgeComponent {
  @Input() variant: BadgeVariant = 'default';
  @Input() className = '';
}
