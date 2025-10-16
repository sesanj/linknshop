export interface DeliveryAddress {
  fullName: string;
  email: string;
  phoneNumber: number;
  homeAddress: string;
  city: string;
  state: string;
  note: string;
  paymentMethod: 'Bank' | 'Card';
}
