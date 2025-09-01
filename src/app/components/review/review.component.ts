import { Component, Input } from '@angular/core';
import { Review } from '../../Models/review.model';
import { reviews } from '../../Data/reviewsData';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-review',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './review.component.html',
  styleUrl: './review.component.css',
})
export class ReviewComponent {
  @Input({ required: true }) reviews!: Review[];
  star: string[] = ['5', '4', '3', '2', '1'];

  filtered: Review[] = [];

  selected: string = 'all';

  constructor() {
    this.filtered = reviews;
  }

  select(filter: string) {
    this.selected = filter;

    this.filtered = this.reviews;

    if (filter !== 'all' && filter !== 'text' && filter !== 'picture') {
      this.filtered = this.reviews.filter(
        (review) => review.rating.toString() == filter
      );
    }
  }

  get filteredReviews() {
    return this.filtered;
  }
}
