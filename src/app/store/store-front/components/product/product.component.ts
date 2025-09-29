import { Component, inject, Input, input, OnInit } from '@angular/core';
import { AllProducts } from '../../../../Data/productData';
import { Product } from '../../../../Models/product.model';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductServiceService } from '../../../../services/product-service.service';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css',
})
export class ProductComponent {
  productService = inject(ProductServiceService);
  @Input({ required: true }) product!: Product;

  clearProductData() {
    this.productService.clearProductData();
  }
}
