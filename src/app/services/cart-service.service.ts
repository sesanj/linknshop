import { Injectable } from '@angular/core';
import { AllCartProducts } from '../Data/cartData';
import { CartProduct } from '../Models/cart.model';

@Injectable({
  providedIn: 'root',
})
export class CartServiceService {
  cartitems: CartProduct[] = AllCartProducts;
  selectAll: boolean = true;

  unselectItem() {
    this.selectAll = false;
  }

  getCartCheckout() {
    return this.cartitems.filter((item) => item.selected === true);
  }

  constructor() {}
}
