import { Injectable } from '@angular/core';
import { AllProducts } from '../Data/productData';
import { Product } from '../Models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductServiceService {
  allProducts: Product[] = AllProducts;

  selectedProduct!: Product;
  size!: string;
  color!: string;
  quantity!: number;

  addSelectedProduct(product: Product) {
    this.selectedProduct = product;
  }

  getProduct(productID: string): Product {
    return this.allProducts.find((product) => product.product_id == productID)!;
  }

  setSize(size: string) {
    this.size = size;
  }

  setColor(color: string) {
    this.color = color;
  }

  setQuantity(quantity: number) {
    this.quantity = quantity;
  }

  clearProductData() {
    this.size = '';
    this.color = '';
    this.quantity = 1;

    console.log('Product Data Cleared');
  }

  checkSelections() {
    if (this.selectedProduct.color || this.selectedProduct.sizes) {
      if (!this.color && !this.size) {
        console.log("Color Not Selected, Can't Proceed");
        return false;
      } else if (this.selectedProduct.color && !this.color) {
        return false;
      } else if (this.selectedProduct.sizes && !this.size) {
        return false;
      }
    }
    return true;
  }
}
