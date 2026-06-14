import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { cn } from '../../lib/utils';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="cn('rounded-lg border bg-card text-card-foreground shadow-sm', className)">
      <ng-content />
    </div>
  `,
})
export class CardComponent {
  @Input() className = '';
  protected cn = cn;
}

@Component({
  selector: 'app-card-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="cn('flex flex-col space-y-1.5 p-6', className)">
      <ng-content />
    </div>
  `,
})
export class CardHeaderComponent {
  @Input() className = '';
  protected cn = cn;
}

@Component({
  selector: 'app-card-title',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3 [class]="cn('text-2xl font-semibold leading-none tracking-tight', className)">
      <ng-content />
    </h3>
  `,
})
export class CardTitleComponent {
  @Input() className = '';
  protected cn = cn;
}

@Component({
  selector: 'app-card-description',
  standalone: true,
  imports: [CommonModule],
  template: `
    <p [class]="cn('text-sm text-muted-foreground', className)">
      <ng-content />
    </p>
  `,
})
export class CardDescriptionComponent {
  @Input() className = '';
  protected cn = cn;
}

@Component({
  selector: 'app-card-content',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="cn('p-6 pt-0', className)">
      <ng-content />
    </div>
  `,
})
export class CardContentComponent {
  @Input() className = '';
  protected cn = cn;
}

@Component({
  selector: 'app-card-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="cn('flex items-center p-6 pt-0', className)">
      <ng-content />
    </div>
  `,
})
export class CardFooterComponent {
  @Input() className = '';
  protected cn = cn;
}
