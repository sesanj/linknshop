import { Routes } from '@angular/router';
import { StoreComponent } from './store/store.component';

export const routes: Routes = [
  { path: 'store', component: StoreComponent },
  { path: 'product', component: StoreComponent },
  { path: 'vendor', component: StoreComponent },
  { path: 'cart', component: StoreComponent },
  { path: 'reviews', component: StoreComponent },
];
