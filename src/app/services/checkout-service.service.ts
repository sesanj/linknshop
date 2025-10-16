import { Injectable, OnInit } from '@angular/core';
import { DeliveryAddress } from '../Models/checkout.model';

@Injectable({
  providedIn: 'root',
})
export class CheckoutServiceService {
  paymentMethod: 'Bank' | 'Card' = 'Bank';
  coupon: string = '';
  deliveryFee: number = 4500;

  userAddress!: DeliveryAddress;

  fullName: string = '';
  email: string = '';
  phoneNumber!: number;
  homeAddress: string = '';
  city: string = '';
  state: string = '';
  note: string = '';

  constructor() {
    this.userAddress = this.getAddressFromLocalStorage();
    console.log('Address Is: ', this.userAddress);
  }

  // ngOnInit() {
  //   this.userAddress = this.getAddressFromLocalStorage();
  //   console.log('Address Is: ', this.userAddress);
  // }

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
      this.saveAddressToLocalStorage();
      return true;
    }
  }

  setDeliveryFee(fee: number) {
    this.deliveryFee = fee;
  }

  setPaymentMethod(method: 'Bank' | 'Card') {
    this.paymentMethod = method;
  }

  saveAddressToLocalStorage() {
    let deliveryInfo: DeliveryAddress = {
      fullName: this.fullName,
      email: this.email,
      phoneNumber: this.phoneNumber,
      homeAddress: this.homeAddress,
      city: this.city,
      state: this.state,
      note: this.note,
      paymentMethod: this.paymentMethod,
    };

    if (deliveryInfo) {
      localStorage.setItem('LNK-DeliveryAddress', JSON.stringify(deliveryInfo));
      this.userAddress = deliveryInfo;
      console.log('Address Saved To Local Storage');
    } else {
      console.log("Invalid delivery info, couldn't save data");
    }
  }

  getAddressFromLocalStorage() {
    let deliveryInfo = localStorage.getItem('LNK-DeliveryAddress');

    if (deliveryInfo) {
      return JSON.parse(deliveryInfo);
    }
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
