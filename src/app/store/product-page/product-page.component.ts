import { Component, inject, Input, OnInit } from '@angular/core';
import { Product } from '../../Models/product.model';
import { ProductServiceService } from '../../services/product-service.service';
import { ProductInfoComponent } from './components/product-info/product-info.component';
import { CallToActionComponent } from './components/call-to-action/call-to-action.component';
import { CarouselComponent } from './components/carousel/carousel.component';
import { ReviewComponent } from '../../components/review/review.component';
import { Review } from '../../Models/review.model';
import { reviews } from '../../Data/reviewsData';

@Component({
  selector: 'app-product-page',
  standalone: true,
  imports: [
    ProductInfoComponent,
    CallToActionComponent,
    CarouselComponent,
    ReviewComponent,
  ],
  templateUrl: './product-page.component.html',
  styleUrl: './product-page.component.css',
})
export class ProductPageComponent implements OnInit {
  productService = inject(ProductServiceService);
  product!: Product;

  allReviews: Review[] = reviews;

  productID: string = '';

  ngOnInit(): void {
    this.productService.clearProductData();
  }

  @Input() set productId(productId: string) {
    this.productID = productId;
    this.loadProduct();
  }

  loadProduct() {
    this.product = this.productService.getProduct(this.productID);
    this.productService.addSelectedProduct(this.product);
  }
}
