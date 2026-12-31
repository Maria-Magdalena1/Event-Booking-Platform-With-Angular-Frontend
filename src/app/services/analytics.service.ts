import { Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { DashboardData } from '../models/profile/dashboard-data';

@Injectable({
  providedIn: 'root',
})
export class AnalyticsService {
  private apiUrl = '/api';

  getDashboard() {
    return httpResource<DashboardData>(() => `${this.apiUrl}/dashboard`);
  }
}
