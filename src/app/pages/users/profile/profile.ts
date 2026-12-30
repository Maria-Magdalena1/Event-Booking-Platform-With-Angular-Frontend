import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';

import { User } from '../../../models/user/user';

import { UserService } from '../../../services/user.service';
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
  //private eventService = inject(EventService);
  //private bookingService = inject(BookingService);
  private authService = inject(AuthService);
  private router = inject(Router);

  profileResource = this.userService.getProfile();
  user = computed(() => this.profileResource.value()?.user ?? null);

  isAdmin = computed(() => this.profileResource.value()?.admin ?? false);

  createdEvents = computed(() => this.profileResource.value()?.createdEvents ?? []);
  bookings = computed(() => this.profileResource.value()?.bookings ?? []);
  allUsers = computed(() => this.profileResource.value()?.allUsers ?? []);
  errorMessage = signal('');

  toggleUserStatus(user: User): void {
    this.userService.toggleBlockUser(user.id).subscribe({
      next: () => {
        this.profileResource.update((profile) => {
          if (!profile || !profile.allUsers) {
            return profile;
          }

          return {
            ...profile,
            allUsers: profile.allUsers.map((u) =>
              u.id === user.id ? { ...u, active: !u.active } : u,
            ),
          };
        });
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
