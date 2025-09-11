import { Component, inject, Input } from '@angular/core';
import { CartProduct } from '../../Models/cart.model';
import { CartServiceService } from '../../services/cart-service.service';
import { CurrencyPipe } from '@angular/common';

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
}
