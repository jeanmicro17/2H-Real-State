export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Apartment {
  id: string;
  name: string;
  description: string;
  zone: 'Centro Histórico' | 'Bocagrande' | 'Castillogrande' | 'Getsemaní';
  pricePerNight: number;
  rating: number;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  mainImage: string;
  gallery: string[];
  coordinates: Coordinates;
  unavailableDates: string[]; // Formato YYYY-MM-DD
  reviews: Review[];
  cleaningFee?: number; // Tarifa fija de limpieza
  registrationFee?: number; // Tarifa de ingreso por huésped
  checkInTime?: string;
  checkOutTime?: string;
  houseRules?: string[];
}

export interface Booking {
  id: string;
  apartmentId: string;
  apartmentName: string;
  apartmentImage: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  guests: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  bookingDate: string;
}

export interface SearchFilters {
  priceRange: [number, number];
  zone: string; // 'all' o zona específica
  checkIn: string; // YYYY-MM-DD o vacío
  checkOut: string; // YYYY-MM-DD o vacío
  guests: number;
}
