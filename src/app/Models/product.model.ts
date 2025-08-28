export interface Tag {
  tag_id: number;
  category_id: number;
  tag_name: string;
}

export interface Image {
  id: number;
  path: string;
  alt: string;
  isPrimary: boolean;
}

export interface Product {
  product_id: string;
  store_id: number;
  title: string;
  description?: string;
  price: number;
  discount?: number;
  image?: Image[];
  tag?: Tag[];
  sizes?: string[];
  color?: string[];
}
