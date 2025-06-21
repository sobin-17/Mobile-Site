import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {
  product: any;
  paymentMode: string = 'card';


  cardNumber: string = '';
  expiry: string = '';
  cvv: string = '';

  upiId: string = '';
  selectedBank: string = '';

  constructor(private router: Router) {
    const nav = this.router.getCurrentNavigation();
    this.product = nav?.extras?.state?.['product'] || history.state['product'];
    console.log('Product received:', this.product);
  }

  ngOnInit(): void {
    if (!this.product) {
      console.warn('Product not passed to payment component.');
    }
  }


  

  getPrice(): number {
    let price = 0;
  
    if (this.product?.specifications?.price) {
      // Handle string like "₹50,000"
      const rawPrice = this.product.specifications.price;
      const match = rawPrice.match(/₹?([\d,]+)/); // extract numeric part
      price = match ? Number(match[1].replace(/,/g, '')) : 0;
    } else if (this.product?.price) {
      // Handle if price is a string or number
      const rawPrice = this.product.price;
      const match = rawPrice.toString().match(/₹?([\d,]+)/);
      price = match ? Number(match[1].replace(/,/g, '')) : Number(rawPrice);
    }
  
    return price;
  }
  
  

  confirmPayment() {
    if (this.paymentMode === 'card') {
      if (!this.cardNumber || !this.expiry || !this.cvv) {
        alert('❌ Please fill all card details.');
        return;
      }
    } else if (this.paymentMode === 'upi') {
      if (!this.upiId || !this.selectedBank) {
        alert('❌ Please enter UPI ID and select a bank.');
        return;
      }
    }

    alert(`✅ Payment done using ${this.paymentMode}`);
    this.router.navigate(['/order-confirmation'], {
      state: {
        order: this.product // send order data
      }
    });
  }
  
}
