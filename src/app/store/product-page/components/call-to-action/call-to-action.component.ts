import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-call-to-action',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './call-to-action.component.html',
  styleUrl: './call-to-action.component.css',
})
export class CallToActionComponent {
  quantity: number = 1;

  increase() {
    this.quantity = this.quantity + 1;
  }

  decrease() {
    if (this.quantity < 2) {
      return;
    }
    this.quantity = this.quantity - 1;
  }
}
