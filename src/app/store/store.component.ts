import { Component } from '@angular/core';
import { StoreSidebarComponent } from './store-sidebar/store-sidebar.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-store',
  standalone: true,
  imports: [StoreSidebarComponent, RouterOutlet],
  templateUrl: './store.component.html',
  styleUrl: './store.component.css',
})
export class StoreComponent {}
