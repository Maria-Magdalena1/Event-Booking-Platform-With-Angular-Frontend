import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventService } from '../../services/event.service';
import { HomeEvent } from '../../models/event/home-event';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private eventService = inject(EventService);
  authService = inject(AuthService);
  eventsResource = this.eventService.getAllEvents<HomeEvent>();
}
