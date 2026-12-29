import { Component, OnInit, signal, inject, computed } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { BookingService } from '../../../services/booking.service';
import { Confirm } from '../../../models/booking/confirm';
@Component({
  selector: 'app-confirmation',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './confirmation.html',
  styleUrl: './confirmation.css',
})
export class Confirmation implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private bookingService = inject(BookingService);

  private bookingId = signal<string | undefined>(undefined);

  bookingResource = this.bookingService.getBookingConfirmation<Confirm>(this.bookingId);

  booking = computed<Confirm | null>(() => this.bookingResource.value() ?? null);

  errorMessage = signal('');
  isProcessing = signal(false);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('bookingId');

    if (id) {
      this.bookingId.set(id);
    } else {
      this.errorMessage.set('Invalid booking ID.');
    }
  }

  async confirmBooking(): Promise<void> {
    await this.updateBookingStatus('confirm');
  }

  async cancelBooking(): Promise<void> {
    await this.updateBookingStatus('cancel');
  }

  private async updateBookingStatus(action: 'confirm' | 'cancel'): Promise<void> {
    this.errorMessage.set('');
    this.isProcessing.set(true);
    try {
      if (action === 'confirm') {
        await firstValueFrom(this.bookingService.confirmBooking(this.bookingId()!));
      } else {
        await firstValueFrom(this.bookingService.cancelBooking(this.bookingId()!));
      }

      await this.router.navigate(['/bookings/status', this.bookingId()]);
    } catch (error) {
      console.error(`Could not ${action} booking:`, error);

      const message =
        error instanceof HttpErrorResponse
          ? error.error?.message || `Could not ${action} booking.`
          : `Could not ${action} booking.`;

      this.errorMessage.set(message);
    } finally {
      this.isProcessing.set(false);
    }
  }
}
