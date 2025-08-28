import { Injectable } from '@angular/core';
import { AllProducts } from '../Data/productData';
import { Product } from '../Models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductServiceService {
  allProducts: Product[] = AllProducts;

  getProduct(productID: string): Product {
    return this.allProducts.find((product) => product.product_id == productID)!;
  }

  // return this.selectedProduct;

  // return this.allProducts.find((product) => {
  //   product.product_id == productID;
  // })!;

  // selectProduct(product: Product) {
  //   this.selectedProduct = product;
  // }

  constructor() {}
}
