import { inject, Injectable, Signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Booking } from '../models/booking/booking';
import { BookingConfirmationResponse } from '../models/booking/booking-confirmation-response';
import { ProfileBooking } from '../models/profile/profile-booking';
import { BookingRequest } from '../models/booking/booking-request';

@Injectable({
  providedIn: 'root',
})
export class BookingService {
  private apiUrl = '/api/bookings';
  // /analytics/dashboard
  private http = inject(HttpClient);

  getMyBookings() {
    return httpResource<ProfileBooking[]>(() => `${this.apiUrl}/my-bookings`);
  }

  createBooking(eventId: string, request: BookingRequest): Observable<Booking> {
    return this.http.post<Booking>(`${this.apiUrl}/create/${eventId}`, request);
  }

  getBookingById(id: Signal<string | undefined>) {
    return httpResource<Booking>(() => {
      const bookingId = id();

      return bookingId ? `${this.apiUrl}/${bookingId}` : undefined;
    });
  }

  getBookingConfirmation(id: Signal<string | undefined>) {
    return httpResource<BookingConfirmationResponse>(() => {
      const bookingId = id();

      return bookingId ? `${this.apiUrl}/confirm/${bookingId}` : undefined;
    });
  }

  confirmBooking(id: string): Observable<Booking> {
    return this.http.post<Booking>(`${this.apiUrl}/confirm/${id}`, {});
  }

  cancelBooking(id: string): Observable<Booking> {
    return this.http.post<Booking>(`${this.apiUrl}/cancel/${id}`, {});
  }
}
