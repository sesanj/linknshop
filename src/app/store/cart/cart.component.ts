import { Component, inject } from '@angular/core';
import { CartItemComponent } from '../../components/cart-item/cart-item.component';
import { CartProduct } from '../../Models/cart.model';
import { AllCartProducts } from '../../Data/cartData';
import { FormsModule } from '@angular/forms';
import { CartServiceService } from '../../services/cart-service.service';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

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

  constructor(private route: Router) {}

  selectAll() {
    this.cartService.selectAllProducts();
  }

  totalCartItems() {
    return this.cartService.cartitems.length;
  }

  continueShopping() {
    this.route.navigate(['/store']);
  }

  get cartTotal() {
    let total = 0;

    this.cartProducts.forEach((item) => {
      item.selected ? (total += item.price * item.quantity) : 0;
    });

    return total;
  }
}
