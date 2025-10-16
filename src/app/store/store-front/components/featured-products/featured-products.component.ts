import { Component } from '@angular/core';
import { ProductComponent } from '../product/product.component';
import { AllProducts } from '../../../../Data/productData';
import { Product } from '../../../../Models/product.model';

@Component({
  selector: 'app-featured-products',
  standalone: true,
  imports: [ProductComponent],
  templateUrl: './featured-products.component.html',
  styleUrl: './featured-products.component.css',
})
export class FeaturedProductsComponent {
  allProducts: Product[] = AllProducts;
}
