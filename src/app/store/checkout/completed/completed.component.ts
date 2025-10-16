import { Component } from '@angular/core';
import { CheckoutNavComponent } from '../../../components/checkout-nav/checkout-nav.component';

@Component({
  selector: 'app-completed',
  standalone: true,
  imports: [CheckoutNavComponent],
  templateUrl: './completed.component.html',
  styleUrl: './completed.component.css',
})
export class CompletedComponent {}
