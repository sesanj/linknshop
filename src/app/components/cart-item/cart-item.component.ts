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
      console.log(this.cartService.cartitems);
      this.cartService.saveToLocalStorage();

      this.cartService.unselectItem();
    } else {
      this.cartItem.selected = true;
      this.cartService.saveToLocalStorage();
    }
  }

  removeProduct(product: CartProduct) {
    this.cartService.removeFromCart(product);
  }

  increaseQuantity() {
    this.cartItem.quantity += 1;
  }

  decreaseQuantity() {
    if (this.cartItem.quantity > 1) {
      this.cartItem.quantity -= 1;
    }
  }
}
