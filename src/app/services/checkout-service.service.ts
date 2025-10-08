import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CheckoutServiceService {
  paymentMethod: 'Bank' | 'Card' = 'Bank';
  coupon: string = '';
  deliveryFee: number = 4500;

  fullName: string = '';
  email: string = '';
  phoneNumber!: number;
  homeAddress: string = '';
  city: string = '';
  state: string = '';
  note: string = '';

  setDeliverInfo(
    name: string,
    email: string,
    phone: number,
    address: string,
    city: string,
    state: string,
    note: string
  ) {
    this.fullName = name;
    this.email = email;
    this.phoneNumber = phone;
    this.homeAddress = address;
    this.city = city;
    this.state = state;
    this.note = note;
  }

  verifyDeliveryForm() {
    if (
      !this.fullName ||
      !this.email ||
      !this.phoneNumber ||
      !this.homeAddress ||
      !this.city ||
      !this.state
    ) {
      return false;
    } else {
      this.printFormInfo();
      return true;
    }
  }

  setDeliveryFee(fee: number) {
    this.deliveryFee = fee;
  }

  setPaymentMethod(method: 'Bank' | 'Card') {
    this.paymentMethod = method;
  }

  printFormInfo() {
    console.log('Full Name: ', this.fullName);
    console.log('Email: ', this.email);
    console.log('Phone Number: ', this.phoneNumber);
    console.log('Home Address: ', this.homeAddress);
    console.log('City: ', this.city);
    console.log('State: ', this.state);
    console.log('Note: ', this.note);
    console.log('Delivery Fee: ', this.deliveryFee);
    console.log('Payment Method: ', this.paymentMethod);
  }
}
