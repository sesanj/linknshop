export interface CartLocalStorage {
  product_id: string;
  quantity: number;
  size?: string;
  color?: string;
}

export interface CartProduct {
  title: string;
  quantity: number;
  price: number;
  image: string;
  size?: string;
  color?: string;
  selected: boolean;
}
