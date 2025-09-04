import { Component } from '@angular/core';
import { Review } from '../../Models/review.model';
import { reviews } from '../../Data/reviewsData';
import { ReviewComponent } from '../../components/review/review.component';

@Component({
  selector: 'app-store-reviews',
  standalone: true,
  imports: [ReviewComponent],
  templateUrl: './store-reviews.component.html',
  styleUrl: './store-reviews.component.css',
})
export class StoreReviewsComponent {
  allReviews: Review[] = reviews;

  rating: number = 0;

  // checked: boolean = false;

  star: number[] = [5, 4, 3, 2, 1];

  select(filter: number) {
    if (filter == this.rating) {
      this.rating = 0;
      return;
    }
  }

  getTotal(rating: number, title: string) {
    let count = 0;
    this.allReviews.forEach((review) =>
      review.rating == rating ? count++ : count + 0
    );

    if (title == 'count') {
      return count;
    } else if (title == 'percent') {
      return (count / this.allReviews.length) * 100;
    } else {
      return;
    }
  }

  getTotalRating() {
    let count = 0;

    this.allReviews.forEach((review) => (count += review.rating));

    return count / this.allReviews.length;
  }
}
