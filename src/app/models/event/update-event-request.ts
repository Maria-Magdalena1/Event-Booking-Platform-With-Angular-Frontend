export interface UpdateEventRequest {
  name: string | null;
  description: string | null;
  venue: string | null;
  location: string | null;
  price: number | null;
  startDate: string | null;
  endDate: string | null;
}
