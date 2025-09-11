import { Component, inject } from '@angular/core';
import { CartItemComponent } from '../../components/cart-item/cart-item.component';
import { CartProduct } from '../../Models/cart.model';
import { AllCartProducts } from '../../Data/cartData';
import { FormsModule } from '@angular/forms';
import { CartServiceService } from '../../services/cart-service.service';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CartItemComponent, FormsModule, CurrencyPipe, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent {
  cartService = inject(CartServiceService);
  cartProducts: CartProduct[] = this.cartService.cartitems;

  selected: boolean = true;

  selectAll() {
    if (this.cartService.selectAll) {
      this.cartProducts.forEach((item) => (item.selected = false));
    } else {
      this.cartProducts.forEach((item) => (item.selected = true));
    }
  }

  get cartTotal() {
    let total = 0;

    this.cartProducts.forEach((item) => {
      item.selected ? (total += item.price) : 0;
    });

    return total;
  }
}
