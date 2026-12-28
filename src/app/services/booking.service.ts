import { inject, Injectable, Signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Booking } from '../models/booking/booking';
import { ProfileBooking } from '../models/profile/profile-booking';
import { BookingRequest } from '../models/booking/booking-request';
import { BookingConfirmation } from '../models/booking/booking-confirmation';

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

  getBookingById<T>(id: Signal<string | undefined>) {
    return httpResource<T>(() => {
      const bookingId = id();

      return bookingId ? `${this.apiUrl}/confirm/${bookingId}` : undefined;
    });
  }

  getBookingConfirmation<T>(id: Signal<string | undefined>) {
    return httpResource<T>(() => {
      const bookingId = id();

      return bookingId ? `${this.apiUrl}/confirm/${bookingId}` : undefined;
    });
  }

  confirmBooking(id: string): Observable<BookingConfirmation> {
    return this.http.post<BookingConfirmation>(`${this.apiUrl}/confirm/${id}`, {});
  }

  cancelBooking(bookingId: string): Observable<BookingConfirmation> {
    return this.http.put<BookingConfirmation>(`${this.apiUrl}/cancel/${bookingId}`, {});
  }

  downloadQRCode(bookingId: string) {
    return this.http.get(`api/user/bookings/download/${bookingId}`, {
      responseType: 'blob',
    });
  }

  downloadBookingPdf(fileName: string) {
    return this.http.get(`/api/bookings/download/${fileName}`, { responseType: 'blob' });
  }
}
