import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type Order = {
  id: string;
  customer: string;
  total: number;
  status: 'Paid' | 'Pending' | 'Refunded';
  date: string; // ISO
};

@Component({
  selector: 'app-orders-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders-table.component.html',
  styleUrl: './orders-table.component.scss'
})
export class OrdersTableComponent {
  sortKey: keyof Order = 'date';
  sortDir: 1 | -1 = -1;

  orders: Order[] = [
    { id: 'ORD-1045', customer: 'Ava Patel',    total: 129.49, status: 'Paid',     date: '2025-02-18' },
    { id: 'ORD-1046', customer: 'Liam Chen',    total: 58.00,  status: 'Pending',  date: '2025-02-19' },
    { id: 'ORD-1047', customer: 'Noah Singh',   total: 260.99, status: 'Paid',     date: '2025-02-20' },
    { id: 'ORD-1048', customer: 'Emma Johnson', total: 84.75,  status: 'Refunded', date: '2025-02-21' },
    { id: 'ORD-1049', customer: 'Olivia Rao',   total: 142.35, status: 'Paid',     date: '2025-02-22' }
  ];

  setSort(key: keyof Order) {
    if (this.sortKey === key) {
      this.sortDir = this.sortDir === 1 ? -1 : 1;
    } else {
      this.sortKey = key;
      this.sortDir = 1;
    }
  }

  get sortedOrders(): Order[] {
    return [...this.orders].sort((a, b) => {
      const ka = a[this.sortKey];
      const kb = b[this.sortKey];
      if (ka < kb) return -1 * this.sortDir;
      if (ka > kb) return  1 * this.sortDir;
      return 0;
    });
  }
}
