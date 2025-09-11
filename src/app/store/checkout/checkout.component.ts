import { Component, inject, OnInit } from '@angular/core';
import { CheckoutNavComponent } from '../../components/checkout-nav/checkout-nav.component';
import { RouterOutlet, RouterLink, Route, Router } from '@angular/router';
import { OrderSummaryComponent } from '../../components/order-summary/order-summary.component';
import { CartProduct } from '../../Models/cart.model';
import { AllCartProducts } from '../../Data/cartData';
import { CartServiceService } from '../../services/cart-service.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CheckoutNavComponent, RouterOutlet, OrderSummaryComponent],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent {
  cartService = inject(CartServiceService);
  cart: CartProduct[] = this.cartService.getCartCheckout();

  // constructor(private router: Router) {}
}
