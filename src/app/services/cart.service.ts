import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartKey = 'my-cart';
  private ordersKey = 'my-orders';

  placeOrder(product: any) {
    const orders = this.getOrders();
    const newOrder = {
      id: 'ORD' + (orders.length + 1),
      date: new Date().toISOString(),
      status: 'Order Placed',
      title: product.title,
      description: product.description,
      img: product.img,
      specifications: product.specifications,
      total: product.specifications?.price || product.price || 0,
      paymentMode: product.paymentMode,
      paymentStatus: product.paymentStatus,
      items: [product],
    };
    orders.push(newOrder);
    localStorage.setItem(this.ordersKey, JSON.stringify(orders));
  }

  getOrders(): any[] {
    const data = localStorage.getItem(this.ordersKey);
    return data ? JSON.parse(data) : [];
  }
  buyNow(product: any) {
    this.placeOrder(product); // place order directly
  }

  add(product: any) {
    let cart = this.getCart();
    cart.push(product);
    localStorage.setItem(this.cartKey, JSON.stringify(cart));
  }

  getCart(): any[] {
    const cart = localStorage.getItem(this.cartKey);
    return cart ? JSON.parse(cart) : [];
  }

  removeItem(index: number) {
    let cart = this.getCart();
    if (index >= 0 && index < cart.length) {
      cart.splice(index, 1);
      localStorage.setItem(this.cartKey, JSON.stringify(cart));
    }
  }

  clearCart() {
    localStorage.removeItem(this.cartKey);
  }
}