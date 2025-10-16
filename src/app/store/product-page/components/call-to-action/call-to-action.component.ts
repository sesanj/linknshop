import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../../../../Models/product.model';
import { ProductServiceService } from '../../../../services/product-service.service';
import { CartServiceService } from '../../../../services/cart-service.service';
import { CartProduct } from '../../../../Models/cart.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-call-to-action',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './call-to-action.component.html',
  styleUrl: './call-to-action.component.css',
})
export class CallToActionComponent {
  productService = inject(ProductServiceService);
  cartService = inject(CartServiceService);

  product!: CartProduct;

  constructor(private router: Router) {}

  quantity: number = 1;

  increase() {
    this.quantity = this.quantity + 1;
  }

  decrease() {
    if (this.quantity < 2) {
      return;
    }
    this.quantity = this.quantity - 1;
  }

  addToCart() {
    if (!this.productService.checkSelections()) {
      alert('Please Choose a Color And Size to Proceed');
      return;
    }

    let product: Product = this.productService.selectedProduct;
    let image: string = '';

    product.image?.forEach((item) =>
      item.isPrimary ? (image = item.path) : ''
    );

    let cartProduct: CartProduct = {
      product_id: product.product_id,
      title: product.title,
      quantity: this.quantity,
      size: this.productService.size,
      color: this.productService.color,
      image: image,
      selected: true,
      price: product.discount || product.price,
    };

    this.cartService.addToCart(cartProduct);
    this.product = cartProduct;
    // this.productService.clearProductData();
  }

  orderNow() {
    if (!this.productService.checkSelections()) {
      alert('Please Choose a Color And Size to Proceed');
      return;
    }

    this.addToCart();

    this.cartService.orderNow(this.product);

    // alert('Product added to Cart');

    this.router.navigate(['store/checkout/delivery']);
  }
}
