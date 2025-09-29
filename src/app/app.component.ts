import { Component } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [RouterOutlet],
})
export class AppComponent {
  constructor(private router: Router) {
    this.router.events.subscribe(() => {
      window.scrollTo({ top: 0 });
    });
  }
}
