import { Injectable, OnInit } from '@angular/core';
import { CartLocalStorage, CartProduct } from '../Models/cart.model';
import { AllProducts } from '../Data/productData';

@Injectable({
  providedIn: 'root',
})
export class CartServiceService {
  cartitems: CartProduct[] = [];
  selectAll: boolean = true;

  allProducts = AllProducts;

  constructor() {
    this.getCartFromLocalStorage();
  }

  unselectItem() {
    this.selectAll = false;
  }

  selectAllProducts() {
    if (this.selectAll) {
      this.cartitems.forEach((item) => (item.selected = false));
    } else {
      this.cartitems.forEach((item) => (item.selected = true));
    }
    this.saveToLocalStorage();
  }

  orderNow(product: CartProduct) {
    this.cartitems.forEach((item) => {
      if (
        item.product_id == product.product_id &&
        item.color == product.color &&
        item.size == product.size
      ) {
        item.selected = true;
        item.quantity = product.quantity;
      } else {
        item.selected = false;
      }
    });

    this.selectAll = false;
    this.saveToLocalStorage();
  }

  getCartCheckout() {
    return this.cartitems.filter((item) => item.selected === true);
  }

  addToCart(product: CartProduct) {
    let productMatch = false;
    this.cartitems.forEach((item) => {
      if (
        item.product_id == product.product_id &&
        item.color == product.color &&
        item.size == product.size
      ) {
        item.quantity += product.quantity;
        productMatch = true;
      }
    });

    if (productMatch) {
      alert('Added To Cart');
      return;
    }

    alert('Added To Cart');

    this.cartitems.push(product);

    this.saveToLocalStorage();
  }

  removeFromCart(product: CartProduct) {
    let index: number = this.cartitems.findIndex((item) => product === item);

    this.cartitems.splice(index, 1);
    this.saveToLocalStorage();
    console.log('Product removed from cart');
  }

  getCartFromLocalStorage() {
    let localStorageCart = localStorage.getItem('LNKShop');
    let allProducts: CartProduct[] = [];

    if (localStorageCart) {
      let cart: CartLocalStorage[] = JSON.parse(localStorageCart);

      cart.some((item) => {
        if (!item.selected) {
          this.selectAll = false;
        }
      });

      if (cart.length == 0) {
        this.selectAll = false;
      }

      cart.forEach((item) => {
        this.allProducts.forEach((prod) => {
          if (item.product_id == prod.product_id) {
            let image: string = '';

            prod.image?.forEach((item) =>
              item.isPrimary ? (image = item.path) : ''
            );
            allProducts.push({
              product_id: prod.product_id,
              title: prod.title,
              quantity: item.quantity,
              price: prod.discount || prod.price,
              image: image,
              size: item.size,
              color: item.color,
              selected: item.selected,
            });
          }
        });
      });

      this.cartitems = allProducts;
    }

    console.log('Retrieved cart from local storage');
  }

  saveToLocalStorage() {
    let localCart: CartLocalStorage[] = [];

    this.cartitems.forEach((product) =>
      localCart.push({
        product_id: product.product_id,
        quantity: product.quantity,
        size: product.size,
        color: product.color,
        selected: product.selected,
      })
    );

    localStorage.setItem('LNKShop', JSON.stringify(localCart));

    console.log('Saved To Local Storage');
  }
}
