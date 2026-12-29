import { Component, OnInit, signal, inject, computed } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { form, FormRoot, FormField, min } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';

import { BookingEvent } from '../../../models/event/booking-event';
import { Booking } from '../../../models/booking/booking';
import { BookingRequest } from '../../../models/booking/booking-request';

import { EventService } from '../../../services/event.service';
import { BookingService } from '../../../services/booking.service';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [RouterLink, FormRoot, FormField],
  templateUrl: './form.html',
  styleUrl: '../../../shared/event-form.css',
})
export class Form implements OnInit {
  bookingRequest = signal<BookingRequest>({
    seatsBooked: 1,
  });

  errorMessage = signal('');

  backUrl = '/events';

  private eventId = signal<string | undefined>(undefined);

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private eventService = inject(EventService);
  private bookingService = inject(BookingService);

  eventResource = this.eventService.getEventById<BookingEvent>(this.eventId);

  event = computed(() => this.eventResource.value() ?? null);

  bookingForm = form(
    this.bookingRequest,
    (path) => {
      min(path.seatsBooked, 1);
    },
    {
      submission: {
        action: async (field) => {
          this.errorMessage.set('');

          const currentEvent = this.event();

          if (!currentEvent) {
            const message = 'Event is not available.';
            this.errorMessage.set(message);

            return {
              kind: 'serverError',
              message,
            };
          }
          const request = field().value();

          if (request.seatsBooked > currentEvent.availableSeats) {
            const message = `Only ${currentEvent.availableSeats} seats are available.`;

            this.errorMessage.set(message);

            return {
              kind: 'serverError',
              message,
            };
          }

          try {
            const booking: Booking = await firstValueFrom(
              this.bookingService.createBooking(this.eventId()!, request),
            );

            console.log('Booking created successfully!', booking);

            await this.router.navigate(['/bookings/confirm', booking.id]);

            return undefined;
          } catch (error) {
            console.error('Could not create booking:', error);

            const message =
              error instanceof HttpErrorResponse
                ? error.error?.message || 'Could not create booking.'
                : 'Could not create booking.';

            this.errorMessage.set(message);

            return {
              kind: 'serverError',
              message,
            };
          }
        },
      },
    },
  );

  ngOnInit(): void {
    const eventId = this.route.snapshot.paramMap.get('eventId');

    if (eventId) {
      this.eventId.set(eventId);
    } else {
      this.errorMessage.set('Invalid event ID.');
    }

    const from = this.route.snapshot.queryParamMap.get('from');

    if (from?.startsWith('/')) {
      this.backUrl = from;
    }
  }
}
