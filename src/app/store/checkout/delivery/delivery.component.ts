import { Component, inject } from '@angular/core';
import { CheckoutNavComponent } from '../../../components/checkout-nav/checkout-nav.component';
import { OrderSummaryComponent } from '../../../components/order-summary/order-summary.component';
import { CartProduct } from '../../../Models/cart.model';
import { CartServiceService } from '../../../services/cart-service.service';
import { FormsModule } from '@angular/forms';
import { CheckoutServiceService } from '../../../services/checkout-service.service';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { DeliveryAddress } from '../../../Models/checkout.model';

@Component({
  selector: 'app-delivery',
  standalone: true,
  imports: [
    CheckoutNavComponent,
    OrderSummaryComponent,
    FormsModule,
    CurrencyPipe,
  ],
  templateUrl: './delivery.component.html',
  styleUrl: './delivery.component.css',
})
export class DeliveryComponent {
  checkoutService = inject(CheckoutServiceService);

  selectedPayment: 'Bank' | 'Card' = 'Bank';
  deliveryFee: number = 4500;

  coupon: string = '';

  fullName: string = '';
  email: string = '';
  phoneNumber!: number;
  homeAddress: string = '';
  city: string = '';
  state: string = '';
  note: string = '';

  cartService = inject(CartServiceService);

  notify() {
    if (this.checkoutService.userAddress) {
      alert(
        'Your delivery info was auto filled, please confirm before you proceed'
      );
    }
  }

  constructor(private route: Router) {
    let deliveryInfo = this.checkoutService.userAddress;
    let cart = this.cartService.cartitems;

    if (cart.length == 0 || !cart.some((item) => item.selected)) {
      route.navigate(['/store/cart']);
    }

    this.fullName = deliveryInfo ? deliveryInfo.fullName : '';
    this.email = deliveryInfo ? deliveryInfo.email : '';
    this.phoneNumber = deliveryInfo
      ? deliveryInfo.phoneNumber
      : this.phoneNumber;
    this.homeAddress = deliveryInfo ? deliveryInfo.homeAddress : '';
    this.city = deliveryInfo ? deliveryInfo.city : '';
    this.state = deliveryInfo ? deliveryInfo.state : '';

    this.selectedPayment = deliveryInfo ? deliveryInfo.paymentMethod : 'Bank';

    this.notify();
  }

  updateForm(event: boolean) {
    console.log('Verified!!!');

    this.checkoutService.setDeliverInfo(
      this.fullName,
      this.email,
      this.phoneNumber,
      this.homeAddress,
      this.city,
      this.state,
      this.note
    );
  }

  selectPaymentMethod(paymentMethod: 'Bank' | 'Card') {
    this.selectedPayment = paymentMethod;
    this.checkoutService.setPaymentMethod(paymentMethod);
  }

  selectDeliveryMethod() {
    if (this.deliveryFee == 4500) {
      this.deliveryFee = 0;
      this.checkoutService.setDeliveryFee(this.deliveryFee);
      console.log(this.deliveryFee);
    } else {
      this.deliveryFee = 4500;
      this.checkoutService.setDeliveryFee(this.deliveryFee);
      console.log(this.deliveryFee);
    }
  }
}
