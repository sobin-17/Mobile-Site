import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports:[CommonModule],
  templateUrl: './product-list.component.html',
  standalone: true,
})
export class ProductListComponent {
  constructor(private router: Router) {}

  products = [
    {
      id: 1,
      title: 'iPhone 15',
      price: 50000
    },
    {
      id: 2,
      title: 'Samsung Galaxy S23',
      specifications: {
        price: 45000
      }
    }
  ];

  goToPayment(product: any) {
    this.router.navigate(['/payment'], { state: { product } });
  }
}
