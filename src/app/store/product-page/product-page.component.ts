import { Component, inject, Input } from '@angular/core';
import { Product } from '../../Models/product.model';
import { ProductServiceService } from '../../services/product-service.service';
import { ProductInfoComponent } from './components/product-info/product-info.component';
import { CallToActionComponent } from './components/call-to-action/call-to-action.component';
import { CarouselComponent } from './components/carousel/carousel.component';

@Component({
  selector: 'app-product-page',
  standalone: true,
  imports: [ProductInfoComponent, CallToActionComponent, CarouselComponent],
  templateUrl: './product-page.component.html',
  styleUrl: './product-page.component.css',
})
export class ProductPageComponent {
  productService = inject(ProductServiceService);
  product!: Product;

  productID: string = '';

  @Input() set productId(productId: string) {
    this.productID = productId;
    this.loadProduct();
  }

  loadProduct() {
    this.product = this.productService.getProduct(this.productID);
  }
}
