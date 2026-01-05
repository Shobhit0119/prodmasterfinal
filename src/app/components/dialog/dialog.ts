import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dialog',
  imports: [FormsModule],
  templateUrl: './dialog.html',
  styleUrl: './dialog.css',
})
export class Dialog {
  @Input() model: any;
  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<any>();

  saveAdd() {// send data back to parent
    this.save.emit(this.model); 
  }

  cancelAdd() {// notify parent
    console.log("dialog.ts")
    this.cancel.emit(); 
  }
}
