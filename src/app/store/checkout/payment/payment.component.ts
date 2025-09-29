import { Component, inject } from '@angular/core';
import { CartServiceService } from '../../../services/cart-service.service';
import { CartProduct } from '../../../Models/cart.model';
import { CheckoutNavComponent } from '../../../components/checkout-nav/checkout-nav.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CheckoutNavComponent],
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.css',
})
export class PaymentComponent {
  cartService = inject(CartServiceService);
  cart: CartProduct[] = this.cartService.getCartCheckout();

  constructor(private route: Router) {}

  paymentCompleted() {
    this.route.navigate(['/store/checkout/completed']);
  }
}
