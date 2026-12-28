export interface BookingConfirmation {
  bookingId: string;
  eventName: string;
  seatsBooked: number;
  status: string;
  qrCodeBase64?: string;
}
