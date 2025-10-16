import { Component, inject, Input } from '@angular/core';
import { Product } from '../../../../Models/product.model';
import { FormsModule, ValueChangeEvent } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { ProductServiceService } from '../../../../services/product-service.service';

@Component({
  selector: 'app-product-info',
  standalone: true,
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './product-info.component.html',
  styleUrl: './product-info.component.css',
})
export class ProductInfoComponent {
  @Input({ required: true }) product!: Product;
  productService = inject(ProductServiceService);

  selectedSize: string = '';
  selectedColor: string = '';

  tags: string[] = ['Men', 'Shirt', 'Sweat Shirt', 'Long Sleeve'];

  selectSize(size: string) {
    this.selectedSize = size;
    this.productService.setSize(size);
  }

  selectColor(value: Event) {
    this.selectedColor = (value.target as HTMLSelectElement).value;

    if (this.selectedColor == 'Select') {
      this.productService.setColor('');
      return;
    }
    this.productService.setColor(this.selectedColor);

    console.log(this.selectedColor);
  }
}
