import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-photo-frame',
  templateUrl: './photo-frame.component.html',
  styleUrls: ['./photo-frame.component.scss'],
})
export class PhotoFrameComponent {
  @Output() liked = new EventEmitter<void>();
  @Input() description = '';
  @Input() src = '';
  @Input() likes = 0;

  like(): void {
    this.liked.emit();
  }
}
