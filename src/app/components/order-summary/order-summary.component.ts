import { Component, inject, Input } from '@angular/core';
import { CartProduct } from '../../Models/cart.model';
import { CartServiceService } from '../../services/cart-service.service';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-order-summary',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './order-summary.component.html',
  styleUrl: './order-summary.component.css',
})
export class OrderSummaryComponent {
  @Input({ required: true }) cartItem!: CartProduct[];
  cartService = inject(CartServiceService);

  @Input({ required: true }) button!: 'Pay' | 'Review';

  constructor(private router: Router) {}

  reviewOrder() {
    this.router.navigate(['/store/checkout/review']);
  }

  payNow() {
    this.router.navigate(['/store/checkout/payment']);
  }
}
