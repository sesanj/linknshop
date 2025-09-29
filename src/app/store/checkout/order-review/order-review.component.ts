import { Component, inject } from '@angular/core';
import { CheckoutNavComponent } from '../../../components/checkout-nav/checkout-nav.component';
import { OrderSummaryComponent } from '../../../components/order-summary/order-summary.component';
import { CartServiceService } from '../../../services/cart-service.service';
import { CartProduct } from '../../../Models/cart.model';

@Component({
  selector: 'app-order-review',
  standalone: true,
  imports: [CheckoutNavComponent, OrderSummaryComponent],
  templateUrl: './order-review.component.html',
  styleUrl: './order-review.component.css',
})
export class OrderReviewComponent {
  cartService = inject(CartServiceService);
  cart: CartProduct[] = this.cartService.getCartCheckout();
}
