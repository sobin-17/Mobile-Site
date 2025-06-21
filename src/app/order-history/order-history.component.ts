import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface OrderItem {
  title: string;
  specifications: { price: number };
}

interface Order {
  id: string;
  date: string;
  status: string;
  items: OrderItem[];
  total: number;
}

@Component({
  selector: 'app-order-history',
  imports:[CommonModule,FormsModule],
  templateUrl: './order-history.component.html',
})
export class OrderHistoryComponent implements OnInit {
  orders: Order[] = [];
  sortBy: 'date' | 'price' = 'date';
  filterByStatus: string = 'All';

  // Pagination variables
  currentPage = 1;
  ordersPerPage = 3;

  ngOnInit(): void {
    const ordersData = localStorage.getItem('orders');
    this.orders = ordersData ? JSON.parse(ordersData) : [];
  }

  get filteredOrders(): Order[] {
    let filtered = this.orders;

    if (this.filterByStatus !== 'All') {
      filtered = filtered.filter(o => o.status === this.filterByStatus);
    }

    return filtered.sort((a, b) => {
      if (this.sortBy === 'price') return b.total - a.total;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  }

  get paginatedOrders(): Order[] {
    const start = (this.currentPage - 1) * this.ordersPerPage;
    return this.filteredOrders.slice(start, start + this.ordersPerPage);
  }

  totalPages(): number {
    return Math.ceil(this.filteredOrders.length / this.ordersPerPage);
  }

  changePage(page: number) {
    if (page < 1 || page > this.totalPages()) return;
    this.currentPage = page;
  }

  cancelOrder(orderId: string) {
    const index = this.orders.findIndex(o => o.id === orderId);
    if (index > -1 && this.orders[index].status !== 'Cancelled') {
      this.orders[index].status = 'Cancelled';
      this.saveOrders();
      alert(`Order ${orderId} cancelled.`);
    }
  }

  private saveOrders() {
    localStorage.setItem('orders', JSON.stringify(this.orders));
  }
}
