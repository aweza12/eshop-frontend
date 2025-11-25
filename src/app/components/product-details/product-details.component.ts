import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Product } from '../../models/product.model';
import { Review } from '../../models/review.model';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent implements OnInit {
  product: Product | undefined;
  reviews: Review[] = [];

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    // Отримуємо ID з URL (наприклад, з /products/1 беремо "1")
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      // 1. Завантажуємо деталі товару
      this.apiService.getProductById(id).subscribe(data => {
        this.product = data;
      });

      // 2. Завантажуємо відгуки до цього товару
      this.apiService.getReviewsForProduct(id).subscribe(data => {
        this.reviews = data;
      });
    }
  }
}
