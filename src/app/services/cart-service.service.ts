import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartServiceService {
  selectAll: boolean = true;

  unselectItem() {
    this.selectAll = false;
  }

  constructor() {}
}
