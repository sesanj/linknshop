import { Routes } from '@angular/router';
import { StoreComponent } from './store/store.component';
import { StoreFrontComponent } from './store/store-front/store-front.component';
import { ProductPageComponent } from './store/product-page/product-page.component';
import { StoreReviewsComponent } from './store/store-reviews/store-reviews.component';
import { CartComponent } from './store/cart/cart.component';
import { VendorProfileComponent } from './vendor-profile/vendor-profile.component';

export const routes: Routes = [
  { path: '', component: StoreComponent },
  {
    path: 'store',
    component: StoreComponent,
    children: [
      { path: '', component: StoreFrontComponent },
      { path: 'product/:productId', component: ProductPageComponent },
      { path: 'cart', component: CartComponent },
      { path: 'reviews', component: StoreReviewsComponent },
    ],
  },
  { path: 'vendor/:vendorId', component: VendorProfileComponent },
];
