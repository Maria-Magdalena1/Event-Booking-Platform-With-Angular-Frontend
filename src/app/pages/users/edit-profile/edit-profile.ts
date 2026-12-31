import { Component, computed, effect, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { form, FormField, FormRoot, required, min } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

import { EditProfileUser } from '../../../models/user/edit-profile-user';
import { UserService } from '../../../services/user.service';

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [RouterLink, FormField, FormRoot],
  templateUrl: './edit-profile.html',
  styleUrl: './edit-profile.css',
})
export class EditProfile {
  user = computed<EditProfileUser | null>(() => {
    const currentUser = this.profileResource.value()?.user;

    if (!currentUser) {
      return null;
    }

    return {
      id: currentUser.id,
      username: currentUser.username,
      email: currentUser.email,
      name: currentUser.name ?? '',
      age: currentUser.age ?? 0,
    };
  });

  profileModel = signal({
    username: '',
    name: '',
    age: 0,
  });

  errorMessage = signal('');

  private userService = inject(UserService);
  private router = inject(Router);

  profileResource = this.userService.getProfile();

  constructor() {
    effect(() => {
      const currentUser = this.user();

      if (currentUser) {
        this.profileModel.set({
          username: currentUser.username,
          name: currentUser.name ?? '',
          age: currentUser.age ?? 0,
        });
      }
    });
  }

  profileForm = form(
    this.profileModel,
    (path) => {
      required(path.username);
      min(path.age, 0);
    },
    {
      submission: {
        action: async (field) => {
          this.errorMessage.set('');

          const currentUser = this.user();

          if (!currentUser) {
            this.errorMessage.set('User profile is not available.');

            return {
              kind: 'serverError',
              message: 'Could not update profile.',
            };
          }

          const updatedUser: EditProfileUser = {
            id: currentUser.id,
            email: currentUser.email,
            username: field().value().username,
            name: field().value().name,
            age: field().value().age,
          };

          try {
            await firstValueFrom(this.userService.updateProfile(updatedUser));

            await this.router.navigate(['/user/profile']);

            return undefined;
          } catch (error) {
            console.error('Error updating profile:', error);

            const message =
              error instanceof HttpErrorResponse
                ? error.error?.message || 'Could not update profile.'
                : 'Could not update profile.';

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
}
