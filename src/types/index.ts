export interface User {
  id: number;
  email: string;
  name: string;
  role: "USER" | "ADMIN";
  createdAt: string;
}

export interface Venue {
  id: number;
  name: string;
  location: string;
  imageUrl: string;
  createdAt: string;
  services: Service[];
  bookings?: Booking[];
}

export interface Service {
  id: number;
  name: string;
  description?: string;
  price: number;
  duration: number; // in minutes
  venueId: number;
  imageUrl: string;
  venue?: Venue;
  createdAt: string;
  bookings?: Booking[];
}

export interface Booking {
  id: number;
  userId: number;
  serviceId: number;
  venueId: number;
  startTime: string;
  endTime: string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
  totalPrice: number;
  notes?: string;
  createdAt: string;
  user: User;
  service: Service;
  venue: Venue;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface SignupData {
  email: string;
  password: string;
  name: string;
}

export interface BookingData {
  serviceId: string;
  startTime: string;
  notes?: string;
}

export interface ApiError {
  message: string;
  statusCode: number;
}
