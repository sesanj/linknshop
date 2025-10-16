import { Component, inject } from '@angular/core';
import { CheckoutNavComponent } from '../../../components/checkout-nav/checkout-nav.component';
import { OrderSummaryComponent } from '../../../components/order-summary/order-summary.component';
import { CartServiceService } from '../../../services/cart-service.service';
import { CartProduct } from '../../../Models/cart.model';
import { Router } from '@angular/router';
import { CheckoutServiceService } from '../../../services/checkout-service.service';
import { DeliveryAddress } from '../../../Models/checkout.model';

@Component({
  selector: 'app-order-review',
  standalone: true,
  imports: [CheckoutNavComponent, OrderSummaryComponent],
  templateUrl: './order-review.component.html',
  styleUrl: './order-review.component.css',
})
export class OrderReviewComponent {
  deliveryInfo!: DeliveryAddress;

  cartService = inject(CartServiceService);
  checkoutServuice = inject(CheckoutServiceService);

  constructor(private route: Router) {
    const address = this.checkoutServuice.userAddress;
    if (!address) {
      route.navigate(['store/checkout/delivery']);
    } else {
      this.deliveryInfo = address;
    }

    // let cart = this.cartService.cartitems;
    // if (cart.length == 0 || !cart.some((item) => item.selected)) {
    //   route.navigate(['/store/cart']);
    // }
  }

  edit() {
    this.route.navigate(['/store/checkout/delivery']);
  }
}
