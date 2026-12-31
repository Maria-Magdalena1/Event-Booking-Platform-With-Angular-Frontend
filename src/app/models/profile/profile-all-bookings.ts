import { ProfileEvent } from './profile-event';

export interface ProfileAllBooking {
  event: ProfileEvent;
  bookedOn: string;
  seatsBooked: number;
  status: string;
}
