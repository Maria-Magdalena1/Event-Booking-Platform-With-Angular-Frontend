import { Component, computed, effect, inject, signal } from '@angular/core';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { form, FormField, FormRoot, min, required } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

import { EditEvent } from '../../../models/event/edit-event';
import { EventService } from '../../../services/event.service';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [RouterLink, FormField, FormRoot],
  templateUrl: './edit.html',
  styleUrl: './edit.css',
})
export class Edit {
  errorMessage = signal('');
  errors = signal<Record<string, string>>({});

  eventRequest = signal<EditEvent>({
    name: '',
    description: '',
    venue: '',
    location: '',
    price: 0,
    startDate: '',
    endDate: '',
  });

  private eventService = inject(EventService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private eventId = signal<string | undefined>(this.route.snapshot.paramMap.get('id') ?? undefined);
  eventResource = this.eventService.getEventById<EditEvent>(this.eventId);
  event = computed(() => this.eventResource.value() ?? null);

  eventForm = form(
    this.eventRequest,
    (path) => {
      required(path.name);
      required(path.description);
      required(path.venue);
      required(path.location);
      required(path.startDate);
      required(path.endDate);

      min(path.price, 0);
    },
    {
      submission: {
        action: async (field) => {
          this.errorMessage.set('');
          this.errors.set({});

          const updatedEvent = field().value();

          const request = {
            ...updatedEvent,
            name: updatedEvent.name || null,
            description: updatedEvent.description || null,
            venue: updatedEvent.venue || null,
            location: updatedEvent.location || null,
            startDate: updatedEvent.startDate || null,
            endDate: updatedEvent.endDate || null,
          };

          try {
            const response = await firstValueFrom(
              this.eventService.updateEvent(this.eventId()!, request),
            );

            console.log('Event updated successfully!', response);

            await this.router.navigate(['/events']);

            return undefined;
          } catch (error) {
            console.error('Error updating event:', error);

            const message =
              error instanceof HttpErrorResponse
                ? error.error?.message || 'Could not update event.'
                : 'Could not update event.';

            this.errorMessage.set(message);

            if (error instanceof HttpErrorResponse && error.error?.errors) {
              this.errors.set(error.error.errors);
            }

            return {
              kind: 'serverError',
              message,
            };
          }
        },
      },
    },
  );

  constructor() {
    effect(() => {
      const loadedEvent = this.eventResource.value();

      if (loadedEvent) {
        const eventData: EditEvent = {
          name: loadedEvent.name,
          description: loadedEvent.description ?? '',
          venue: loadedEvent.venue,
          location: loadedEvent.location,
          price: loadedEvent.price,
          startDate: loadedEvent.startDate?.slice(0, 16) || '',
          endDate: loadedEvent.endDate?.slice(0, 16) || '',
        };

        this.eventRequest.set(eventData);
      }
    });

    if (!this.eventId()) {
      this.errorMessage.set('Invalid event ID.');
    }
  }
}
