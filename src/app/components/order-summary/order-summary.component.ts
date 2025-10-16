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
  cartProducts: CartProduct[] = [];
  cartService = inject(CartServiceService);
  checkoutService = inject(CheckoutServiceService);

  discount: number = 5000;

  @Input({ required: true }) button!: 'Pay' | 'Review';

  @Output() updateDeliveryForm = new EventEmitter<boolean>();

  constructor(private router: Router) {
    this.cartProducts = this.cartService.cartitems.filter(
      (item) => item.selected
    );
  }

  reviewOrder() {
    this.updateDeliveryForm.emit(true);

    if (this.checkoutService.verifyDeliveryForm()) {
      this.router.navigate(['/store/checkout/review']);
    } else {
      alert('Please Fill The Form');
      return;
    }
  }

  get deliveryFee() {
    return this.checkoutService.deliveryFee;
  }

  payNow() {
    this.router.navigate(['/store/checkout/payment']);
  }

  get cartTotal() {
    let total = 0;

    this.cartProducts.forEach((item) => {
      item.selected ? (total += item.price * item.quantity) : 0;
    });

    return total;
  }
}
