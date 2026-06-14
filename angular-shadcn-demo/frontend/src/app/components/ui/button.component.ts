import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';

type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost';
type ButtonSize = 'default' | 'sm' | 'lg';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <button
      [type]="type"
      [disabled]="disabled"
      [class]="classes"
      (click)="clicked.emit($event)"
    >
      <ng-content />
    </button>
  `,
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'default';
  @Input() size: ButtonSize = 'default';
  @Input() type: 'button' | 'submit' = 'button';
  @Input() disabled = false;
  @Input() className = '';
  @Output() clicked = new EventEmitter<Event>();

  get classes(): string {
    const sizeClass = this.size === 'default' ? 'btn--default-size' : `btn--${this.size}`;
    return `btn btn--${this.variant} ${sizeClass} ${this.className}`.trim();
  }
}
