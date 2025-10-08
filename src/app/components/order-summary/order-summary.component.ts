import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { CartProduct } from '../../Models/cart.model';
import { CartServiceService } from '../../services/cart-service.service';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { CheckoutServiceService } from '../../services/checkout-service.service';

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
  checkoutService = inject(CheckoutServiceService);

  @Input({ required: true }) button!: 'Pay' | 'Review';

  @Output() updateDeliveryForm = new EventEmitter<boolean>();

  constructor(private router: Router) {}

  reviewOrder() {
    this.updateDeliveryForm.emit(true);

    if (this.checkoutService.verifyDeliveryForm()) {
      this.router.navigate(['/store/checkout/review']);
    } else {
      alert('Please Fill The Form');
      return;
    }
  }

  payNow() {
    this.router.navigate(['/store/checkout/payment']);
  }
}
