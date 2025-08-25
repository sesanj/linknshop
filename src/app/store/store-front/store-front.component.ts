import { Component } from '@angular/core';
import { BannerComponent } from './components/banner/banner.component';
import { StoreBioComponent } from './components/store-bio/store-bio.component';

@Component({
  selector: 'app-store-front',
  standalone: true,
  imports: [BannerComponent, StoreBioComponent],
  templateUrl: './store-front.component.html',
  styleUrl: './store-front.component.css',
})
export class StoreFrontComponent {}
