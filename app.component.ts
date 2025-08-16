import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { OrdersTableComponent } from './components/orders-table/orders-table.component';
import { SalesChartComponent } from './components/sales-chart/sales-chart.component';
import { StatCardComponent } from './components/stat-card/stat-card.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NavbarComponent, SidebarComponent, OrdersTableComponent, SalesChartComponent, StatCardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {}
