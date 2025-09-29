import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-checkout-nav',
  standalone: true,
  imports: [],
  templateUrl: './checkout-nav.component.html',
  styleUrl: './checkout-nav.component.css',
})
export class CheckoutNavComponent implements OnInit {
  activeNav: number = 1;

  @Input({ required: true }) nav: string = '';

  ngOnInit() {
    switch (this.nav) {
      case 'delivery':
        this.activeNav = 1;
        break;
      case 'review':
        this.activeNav = 2;
        break;
      case 'payment':
        this.activeNav = 3;
        break;
      case 'completed':
        this.activeNav = 4;
        console.log('In Here');
        break;
      default:
        this.activeNav = 1;
    }
  }
}
