import { User } from '../user/user';
import { ProfileEvent } from './profile-event';
import { ProfileAllBooking } from './profile-all-bookings';

export interface ProfileResponse {
  user: User;
  createdEvents: ProfileEvent[];
  bookings: ProfileAllBooking[];
  allUsers: User[] | null;
  admin: boolean;
}
