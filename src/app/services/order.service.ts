// src/app/services/order.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private orderKey = 'my-orders';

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
      items: [product]
    };
    orders.push(newOrder);
    localStorage.setItem('my-orders', JSON.stringify(orders));
  }
  

  getOrders(): any[] {
    return JSON.parse(localStorage.getItem('my-orders') || '[]');
  }
  
  updateOrderStatus(orderId: string, newStatus: string) {
    const orders = this.getOrders();
    const index = orders.findIndex(order => order.id === orderId);
    if (index !== -1) {
      orders[index].status = newStatus;
      localStorage.setItem('my-orders', JSON.stringify(orders));
    }
  }
  
  cancelOrder(orderId: string) {
    this.updateOrderStatus(orderId, 'Cancelled');
    
  }
  

  
}
