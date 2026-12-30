import { inject, Injectable } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EditProfileUser } from '../models/user/edit-profile-user';

import { User } from '../models/user/user';
import { ProfileResponse } from '../models/profile/profile-response';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = '/api/user';

  private http = inject(HttpClient);

  getProfile() {
    return httpResource<ProfileResponse>(() => `${this.apiUrl}/profile`);
  }

  updateProfile(user: EditProfileUser): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/profile/edit`, user);
  }

  toggleBlockUser(userId: string): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/block/${userId}`, {});
  }
}
