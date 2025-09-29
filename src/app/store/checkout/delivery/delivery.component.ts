import { Component, inject } from '@angular/core';
import { CheckoutNavComponent } from '../../../components/checkout-nav/checkout-nav.component';
import { OrderSummaryComponent } from '../../../components/order-summary/order-summary.component';
import { CartProduct } from '../../../Models/cart.model';
import { CartServiceService } from '../../../services/cart-service.service';

@Component({
  selector: 'app-delivery',
  standalone: true,
  imports: [CheckoutNavComponent, OrderSummaryComponent],
  templateUrl: './delivery.component.html',
  styleUrl: './delivery.component.css',
})
export class DeliveryComponent {
  selectedPayment: string = 'bank';

  cartService = inject(CartServiceService);
  cart: CartProduct[] = this.cartService.getCartCheckout();

  selectPayment(paymentMethod: string) {
    this.selectedPayment = paymentMethod;
  }
}
