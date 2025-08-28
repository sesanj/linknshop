import { Component, Input } from '@angular/core';
import { Product } from '../../../../Models/product.model';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-info',
  standalone: true,
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './product-info.component.html',
  styleUrl: './product-info.component.css',
})
export class ProductInfoComponent {
  @Input({ required: true }) product!: Product;

  selection: string = '';

  // deliveryInfo: {image: string, text: string}[] = [{image: '', text: ''}]

  selectSize(size: string) {
    this.selection = size;
  }
}
