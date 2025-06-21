import { Component, OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];

  constructor(private cartService: CartService, private router: Router) {} // ✅ inject router here

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    this.cartItems = this.cartService.getCart();
  }

  removeItem(index: number) {
    this.cartService.removeItem(index);
    this.loadCart();
  }

  buyNow(item: any) {
    
    // ✅ Navigate to payment page with product data
    this.router.navigate(['/payment'], { state: { product: item } });
    this.removeItem(this.cartItems.indexOf(item));
  }

  clearCart() {
    this.cartService.clearCart();
    this.loadCart();
  }

  getTotalPrice(): number {
    return this.cartItems.reduce((total, item) => {
      const rawPrice = item?.specifications?.price || '';
      const match = rawPrice.match(/₹([\d,]+)/); // extract ₹ number only
      const price = match ? Number(match[1].replace(/,/g, '')) : 0;
      return total + price;
    }, 0);
  }

  proceedToCheckout() {
    alert('Order placed successfully! Tracking ID: ORD' + Math.floor(Math.random() * 100000));
    this.clearCart();
  }
}
