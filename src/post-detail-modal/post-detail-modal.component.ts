import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Post } from '../data.service';


@Component({
  selector: 'app-post-detail-modal',
  templateUrl: './post-detail-modal.component.html',
  styleUrls: ['./post-detail-modal.component.css'],
  standalone:false
})
export class PostDetailModalComponent {
  @Input() post!: Post;
  @Output() close = new EventEmitter<void>();

  onClose(): void {
    this.close.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }
}