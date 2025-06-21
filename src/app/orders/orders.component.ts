import { Component, OnInit } from '@angular/core';
import { OrderService } from '../services/order.service';
import { CommonModule } from '@angular/common';

interface OrderItem {
  id: number;
  img: string;
  title: string;
  description: string;
  specifications: {
    price: number;
  };
}

interface Order {
img: any;
title: any;
description: any;
specifications: any;
  id: string;
  date: string;
  status: string;
  total: number;
  items: OrderItem[];
}

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.component.html',
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
item: any;
product: any;
order:any;
  status: string | undefined;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    // Fetch and sort orders by latest first
    this.orders = this.orderService.getOrders().sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  }
  
  cancelOrder(orderId: string) {
    this.orderService.cancelOrder(orderId);
    this.orders = this.orderService.getOrders();
  }
  
  nextStatus(orderId: string, currentStatus: string) {
    const statusFlow = ['Order Placed', 'Shipped', 'Delivered'];
    const currentIndex = statusFlow.indexOf(currentStatus);
    if (currentIndex !== -1 && currentIndex < statusFlow.length - 1) {
      const next = statusFlow[currentIndex + 1];
      this.orderService.updateOrderStatus(orderId, next);
      this.orders = this.orderService.getOrders();
    }
  }
  
}
