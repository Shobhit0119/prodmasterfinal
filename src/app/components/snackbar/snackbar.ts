import { NgClass, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-snackbar',
  imports: [NgIf, NgClass],
  templateUrl: './snackbar.html',
  styleUrl: './snackbar.css',
})
export class Snackbar implements OnInit {
  @Input() message: string = '';
  @Input() type: 'success' | 'error' = 'success';
  @Input() duration: number = 3000;
  @Output() closed = new EventEmitter<void>();

  isVisible = true;

  ngOnInit(): void {
    setTimeout(()=> {
      this.isVisible = false;
      this.closed.emit();
    }, this.duration);
  }
}
