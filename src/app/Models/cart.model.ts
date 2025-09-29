export interface CartLocalStorage {
  product_id: string;
  quantity: number;
  size?: string;
  color?: string;
  selected: boolean;
}

export interface CartProduct {
  product_id: string;
  title: string;
  quantity: number;
  price: number;
  image: string;
  size?: string;
  color?: string;
  selected: boolean;
}
