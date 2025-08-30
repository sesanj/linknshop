import { Component, inject } from '@angular/core';
import { ProductComponent } from '../../../store-front/components/product/product.component';
import { Product } from '../../../../Models/product.model';
import { ProductServiceService } from '../../../../services/product-service.service';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [ProductComponent],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.css',
})
export class CarouselComponent {
  productService = inject(ProductServiceService);
  products: Product[] = this.productService.allProducts;

  translation: string = '';
  computed: number = 0;

  desktopShift: number = 25.5;
  desktopView: number = 4;

  next() {
    if (this.computed == (this.products.length - this.desktopView) * -25.5) {
      return;
    }
    this.computed = this.computed - this.desktopShift;
    this.updateView();
  }

  previous() {
    if (this.computed == 0) {
      return;
    }
    this.computed = this.computed + this.desktopShift;
    this.updateView();
  }

  updateView() {
    this.translation = `translateX(${this.computed}%)`;
  }
}
