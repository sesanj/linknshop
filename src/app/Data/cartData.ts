import { CartProduct } from '../Models/cart.model';

export const AllCartProducts: CartProduct[] = [
  {
    title: 'Blue Denim Jeans',
    quantity: 1,
    price: 6500,
    image: '6.png',
    size: '32',
    color: 'Blue',
    selected: true,
  },
  {
    title: 'Running Sneakers',
    quantity: 1,
    price: 22000,
    image: '5.png',
    size: '42',
    color: 'Black',
    selected: true,
  },
  {
    title: 'Leather Handbag',
    quantity: 1,
    price: 9500,
    image: '1.png',
    color: 'Brown',
    selected: true,
  },
  {
    title: 'Summer Dress',
    quantity: 3,
    price: 9700,
    image: '2.png',
    size: 'S',
    color: 'Yellow',
    selected: true,
  },
  {
    title: 'Hooded Sweatshirt',
    quantity: 1,
    price: 11000,
    image: '4.png',
    size: 'L',
    color: 'Gray',
    selected: true,
  },
];
