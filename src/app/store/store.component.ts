import { Component } from '@angular/core';
import { StoreSidebarComponent } from './store-sidebar/store-sidebar.component';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';

@Component({
  selector: 'app-store',
  standalone: true,
  imports: [StoreSidebarComponent, RouterOutlet, HeaderComponent],
  templateUrl: './store.component.html',
  styleUrl: './store.component.css',
})
export class StoreComponent {}
