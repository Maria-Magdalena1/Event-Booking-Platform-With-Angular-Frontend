import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';

import { User } from '../../../models/user/user';

import { UserService } from '../../../services/user.service';
import { EventService } from '../../../services/event.service';
import { BookingService } from '../../../services/booking.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterLink, DatePipe],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  private userService = inject(UserService);
  private eventService = inject(EventService);
  private bookingService = inject(BookingService);
  private authService = inject(AuthService);
  private router = inject(Router);

  profileResource = this.userService.getProfile();
  user = computed(() => this.profileResource.value() ?? null);

  isAdmin = computed(() => this.profileResource.value()?.role === 'ADMIN');

  createdEventsResource = this.eventService.getMyCreatedEvents();
  bookingsResource = this.bookingService.getMyBookings();
  allUsersResource = this.userService.getAllUsers(this.isAdmin);
  errorMessage = signal('');

  toggleUserStatus(user: User): void {
    this.userService.toggleBlockUser(user.id).subscribe({
      next: () => {
        this.allUsersResource.update(
          (users) => users?.map((u) => (u.id === user.id ? { ...u, active: !u.active } : u)) ?? [],
        );
      },
      error: (error) => {
        console.error('Could not update user status.', error);
      },
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
