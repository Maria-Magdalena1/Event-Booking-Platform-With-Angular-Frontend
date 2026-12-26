import { inject, Injectable, Signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CreatedEventsProfile } from '../models/event/created-events-profile';
import { CreateEvent } from '../models/event/create-event';
import { UpdateEventRequest } from '../models/event/update-event-request';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  private apiUrl = '/api/events';

  private http = inject(HttpClient);

  addEvent(event: CreateEvent): Observable<Event> {
    return this.http.post<Event>(`${this.apiUrl}/add-event`, event);
  }

  //isAdmin = computed(() => this.user()?.role === 'ADMIN');
  //nikude ne go pishem za caneditordelete
  getAllEvents<T>() {
    return httpResource<T[]>(() => this.apiUrl);
  }

  //events/id
  getMyCreatedEvents() {
    return httpResource<CreatedEventsProfile[]>(() => `${this.apiUrl}/my-events`);
  }

  //pak vsichko
  getEventById<T>(id: Signal<string | undefined>) {
    return httpResource<T>(() => {
      const eventId = id();

      return eventId ? `${this.apiUrl}/${eventId}` : undefined;
    });
  }

  //tuk shte ni trqbva event s vsichko
  //id name description,startdate,enddate,venue,location,price,totalseats,availableseats
  //creator,canbook,caneditdelete
  createEvent(event: Event): Observable<Event> {
    return this.http.post<Event>(this.apiUrl, event);
  }

  getEventForEdit<T>(id: string) {
    return this.http.get<T>(`${this.apiUrl}/${id}/event-edit`);
  }
  //id name description,startdate,enddate,venue,location,price,totalseats,availableseats
  updateEvent(id: string, event: UpdateEventRequest): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${this.apiUrl}/${id}/event-edit`, event);
  }

  deleteEvent(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  //generateDescription(title: string): Observable<{ description: string }> {
  //  return this.http.get<{ description: string }>(`${this.apiUrl}/description`, {
  //    params: { title },
  //  });
  //}

  generateDescription(title: string): Observable<{ description: string }> {
    return this.http.get<{ description: string }>('/ai/description', { params: { title } });
  }

  //generateDescription(title: string): Observable<{ description: string }> {
  //     return this.http.post<{ description: string }>(`${this.apiUrl}/description`, { title });
  //   }
}
