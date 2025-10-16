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
  star: number[] = [5, 4, 3, 2, 1];

  @Input({ required: true }) title: string = '';
  @Input({ required: true }) displayFilter: boolean = false;

  filtered: Review[] = [];

  selected: string | number = 'all';

  constructor() {
    this.filtered = reviews;
  }

  select(filter: string | number) {
    if (filter == this.selected) {
      filter = 'all';
      this.selected = 'all';
    } else {
      this.selected = filter;
    }

    this.filtered = this.reviews;

    if (filter !== 'all' && filter !== 'text' && filter !== 'picture') {
      this.filtered = this.reviews.filter(
        (review) => review.rating.toString() == filter.toString()
      );
    }
  }

  get filteredReviews() {
    return this.filtered;
  }

  getTotal(rating: number, title: string) {
    let count = 0;
    this.reviews.forEach((review) =>
      review.rating == rating ? count++ : count + 0
    );

    if (title == 'count') {
      return count;
    } else if (title == 'percent') {
      return (count / this.reviews.length) * 100;
    } else {
      return;
    }
  }
}
