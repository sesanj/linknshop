import { Routes } from '@angular/router';
import { StoreComponent } from './store/store.component';
import { StoreFrontComponent } from './store/store-front/store-front.component';
import { ProductPageComponent } from './store/product-page/product-page.component';
import { StoreReviewsComponent } from './store/store-reviews/store-reviews.component';
import { CartComponent } from './store/cart/cart.component';
import { VendorProfileComponent } from './vendor-profile/vendor-profile.component';
import { CheckoutComponent } from './store/checkout/checkout.component';
import { DeliveryComponent } from './store/checkout/delivery/delivery.component';
import { PaymentComponent } from './store/checkout/payment/payment.component';
import { CompletedComponent } from './store/checkout/completed/completed.component';
import { OrderReviewComponent } from './store/checkout/order-review/order-review.component';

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
      {
        path: 'checkout',
        component: CheckoutComponent,
        children: [
          {
            path: '',
            redirectTo: 'delivery',
            pathMatch: 'full',
          },
          { path: 'delivery', component: DeliveryComponent },
          { path: 'review', component: OrderReviewComponent },
          { path: 'payment', component: PaymentComponent },
          { path: 'completed', component: CompletedComponent },
        ],
      },
    ],
  },
  { path: 'vendor/:vendorId', component: VendorProfileComponent },
];
