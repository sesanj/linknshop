import { Component, inject } from '@angular/core';
import { CartServiceService } from '../../services/cart-service.service';
import { CurrencyPipe } from '@angular/common';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  cartService = inject(CartServiceService);

  cartCount() {
    return this.cartService.cartitems.length;
  }

  get cartTotal() {
    let total = 0;

    this.cartService.cartitems.forEach((item) => {
      item.selected ? (total += item.price * item.quantity) : 0;
    });

    return total;
  }
}
