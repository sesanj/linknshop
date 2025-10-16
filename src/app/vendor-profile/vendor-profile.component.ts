import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-vendor-profile',
  standalone: true,
  imports: [],
  templateUrl: './vendor-profile.component.html',
  styleUrl: './vendor-profile.component.css',
})
export class VendorProfileComponent {
  vend: string = '';

  @Input() set vendorId(vendorId: string) {
    this.vend = vendorId;
    console.log('ID Here:', this.vend);
    console.log('ID Heress:', this.vend);
  }
}
