import { Component, inject, Input } from '@angular/core';
import { CartProduct } from '../../Models/cart.model';
import { CurrencyPipe } from '@angular/common';
import { CartServiceService } from '../../services/cart-service.service';

@Component({
  selector: 'app-cart-item',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.css',
})
export class CartItemComponent {
  @Input({ required: true }) cartItem!: CartProduct;
  cartService = inject(CartServiceService);

  select() {
    if (this.cartItem.selected == true) {
      this.cartItem.selected = false;
      this.cartService.unselectItem();
    } else {
      this.cartItem.selected = true;
    }

    // console.log('Checked: ', this.cartItem.selected);
  }
}
