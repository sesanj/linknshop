import { Component, Input, input } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-store-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './store-sidebar.component.html',
  styleUrl: './store-sidebar.component.css',
})
export class StoreSidebarComponent {
  activeNav: String = '';

  constructor(private route: ActivatedRoute) {}
}
