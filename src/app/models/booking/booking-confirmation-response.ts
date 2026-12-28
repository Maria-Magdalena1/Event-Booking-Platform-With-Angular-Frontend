import { BookingConfirmation } from './booking-confirmation';

export interface BookingConfirmationResponse extends BookingConfirmation {
  eventId: string;
  totalPrice: number;
  message: string;
  pdfFileName: string;
  googleCalendarLink: string;
}
