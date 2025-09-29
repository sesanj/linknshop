import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CartProduct } from '../../Models/cart.model';
import { CartServiceService } from '../../services/cart-service.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent {
  cartService = inject(CartServiceService);
  cart: CartProduct[] = this.cartService.getCartCheckout();
}
