import { Component, OnInit, signal, inject, computed, effect } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { BookingService } from '../../../services/booking.service';
import { BookingConfirmationResponse } from '../../../models/booking/booking-confirmation-response';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-status',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './status.html',
  styleUrl: './status.css',
})
export class Status implements OnInit {
  private route = inject(ActivatedRoute);
  private bookingService = inject(BookingService);

  private bookingId = signal<string | undefined>(undefined);

  bookingResource = this.bookingService.getBookingConfirmation<BookingConfirmationResponse>(
    this.bookingId,
  );
  booking = computed(() => this.bookingResource.value() ?? null);

  message = computed(() => this.bookingResource.value()?.message ?? '');

  pdfFileName = computed(() => this.bookingResource.value()?.pdfFileName ?? '');

  googleCalendarLink = computed(() => this.bookingResource.value()?.googleCalendarLink ?? '');

  errorMessage = computed(() => {
    const error = this.bookingResource.error();

    if (error) {
      return 'Could not load booking details.';
    }

    return '';
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('bookingId');

    if (id) {
      this.bookingId.set(id);
    }
  }

  async downloadQRCode(): Promise<void> {
    const bookingId = this.bookingId();

    if (!bookingId) {
      console.error('Booking ID is missing.');
      return;
    }

    try {
      const blob = await firstValueFrom(this.bookingService.downloadQRCode(bookingId));

      this.downloadFile(blob, 'booking.png');
    } catch (error) {
      console.error('Could not download QR code:', error);
    }
  }

  async downloadPdf(): Promise<void> {
    const fileName = this.pdfFileName();

    if (!fileName) {
      console.error('PDF file name is missing.');
      return;
    }

    try {
      const blob = await firstValueFrom(this.bookingService.downloadBookingPdf(fileName));
      this.downloadFile(blob, fileName);
    } catch (error) {
      console.error('Could not download booking PDF:', error);
    }
  }

  private downloadFile(blob: Blob, fileName: string): void {
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    link.remove();

    setTimeout(() => window.URL.revokeObjectURL(url), 1000);
  }
}
