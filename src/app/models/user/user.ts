export interface User {
  id: string;
  username: string;
  email: string;
  name?: string;
  age?: number;
  joinedAt: string;
  role: string;
  active: boolean;
}
