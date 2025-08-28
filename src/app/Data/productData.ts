import { Product } from '../Models/product.model';

export const AllProducts: Product[] = [
  {
    store_id: 1,
    product_id: '1',
    title: "Men's T-Shirt (Black)",
    description:
      'This T-shirt comes in various colors and sizes ranging from small to extra large, and colors Red, White & Black.',
    price: 9500,
    image: [{ id: 1, path: 'products/1.png', alt: 'a shirt', isPrimary: true }],
    tag: [{ tag_id: 1, tag_name: 'Shirt', category_id: 4 }],
  },
  {
    store_id: 2,
    product_id: '2',
    title: 'Blue Mens Sleeve',
    description:
      'This T-shirt comes in various colors and sizes ranging from small to extra large, and colors Red, White & Black.',
    price: 17500,
    discount: 9700,
    image: [{ id: 1, path: 'products/2.png', alt: 'a shirt', isPrimary: true }],
    tag: [{ tag_id: 1, tag_name: 'Shirt', category_id: 4 }],
  },
  {
    store_id: 3,
    product_id: '3',
    title: 'Men’s Markers T-Shirt',
    description:
      'This T-shirt comes in various colors and sizes ranging from small to extra large, and colors Red, White & Black.',
    price: 14000,
    image: [{ id: 1, path: 'products/3.png', alt: 'a shirt', isPrimary: true }],
    tag: [{ tag_id: 1, tag_name: 'Shirt', category_id: 4 }],
  },
  {
    store_id: 4,
    product_id: '4',
    title: 'Men Cotton Sweat Shirt',
    description:
      'This T-shirt comes in various colors and sizes ranging from small to extra large, and colors Red, White & Black.',
    price: 11000,
    image: [{ id: 1, path: 'products/4.png', alt: 'a shirt', isPrimary: true }],
    tag: [{ tag_id: 1, tag_name: 'Shirt', category_id: 4 }],
  },
  {
    store_id: 5,
    product_id: '5',
    title: 'Brown Sued Jacket',
    description:
      'This T-shirt comes in various colors and sizes ranging from small to extra large, and colors Red, White & Black.',
    price: 22000,
    image: [
      { id: 1, path: 'products/5.png', alt: 'a shirt', isPrimary: true },
      { id: 2, path: 'products/6.png', alt: 'a shirt', isPrimary: false },
      { id: 3, path: 'products/3.png', alt: 'a shirt', isPrimary: false },
      { id: 4, path: 'products/1.png', alt: 'a shirt', isPrimary: false },
    ],
    tag: [{ tag_id: 1, tag_name: 'Shirt', category_id: 4 }],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    color: ['Black', 'Green', 'Blue', 'Red', 'Orange'],
  },
  {
    store_id: 6,
    product_id: '6',
    title: 'White Polo Shirt',
    description:
      'This T-shirt comes in various colors and sizes ranging from small to extra large, and colors Red, White & Black.',
    price: 6500,
    image: [{ id: 1, path: 'products/6.png', alt: 'a shirt', isPrimary: true }],
    tag: [{ tag_id: 1, tag_name: 'Shirt', category_id: 4 }],
  },
  {
    store_id: 7,
    product_id: '7',
    title: "Men's T-Shirt (Black)",
    description:
      'This T-shirt comes in various colors and sizes ranging from small to extra large, and colors Red, White & Black.',
    price: 9500,
    image: [{ id: 1, path: 'products/1.png', alt: 'a shirt', isPrimary: true }],
    tag: [{ tag_id: 1, tag_name: 'Shirt', category_id: 4 }],
  },
  {
    store_id: 8,
    product_id: '8',
    title: 'Blue Mens Sleeve',
    description:
      'This T-shirt comes in various colors and sizes ranging from small to extra large, and colors Red, White & Black.',
    price: 17500,
    discount: 9700,
    image: [{ id: 1, path: 'products/2.png', alt: 'a shirt', isPrimary: true }],
    tag: [{ tag_id: 1, tag_name: 'Shirt', category_id: 4 }],
  },
  {
    store_id: 9,
    product_id: '9',
    title: 'Men’s Markers T-Shirt',
    description:
      'This T-shirt comes in various colors and sizes ranging from small to extra large, and colors Red, White & Black.',
    price: 14000,
    image: [{ id: 1, path: 'products/3.png', alt: 'a shirt', isPrimary: true }],
    tag: [{ tag_id: 1, tag_name: 'Shirt', category_id: 4 }],
  },
  {
    store_id: 10,
    product_id: '10',
    title: 'Men Cotton Sweat Shirt',
    description:
      'This T-shirt comes in various colors and sizes ranging from small to extra large, and colors Red, White & Black.',
    price: 11000,
    image: [{ id: 1, path: 'products/4.png', alt: 'a shirt', isPrimary: true }],
    tag: [{ tag_id: 1, tag_name: 'Shirt', category_id: 4 }],
  },
  {
    store_id: 11,
    product_id: '11',
    title: 'Brown Sued Jacket',
    description:
      'This T-shirt comes in various colors and sizes ranging from small to extra large, and colors Red, White & Black.',
    price: 22000,
    image: [{ id: 1, path: 'products/5.png', alt: 'a shirt', isPrimary: true }],
    tag: [{ tag_id: 1, tag_name: 'Shirt', category_id: 4 }],
  },
  {
    store_id: 12,
    product_id: '12',
    title: 'White Polo Shirt',
    description:
      'This T-shirt comes in various colors and sizes ranging from small to extra large, and colors Red, White & Black.',
    price: 6500,
    image: [{ id: 1, path: 'products/6.png', alt: 'a shirt', isPrimary: true }],
    tag: [{ tag_id: 1, tag_name: 'Shirt', category_id: 4 }],
  },
];
