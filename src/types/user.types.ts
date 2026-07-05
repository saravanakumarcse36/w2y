export type UserRole = 'customer' | 'vendor' | 'delivery_partner' | 'admin';

export interface Address {
  id: string;
  label: 'Home' | 'Work' | 'Custom';
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  lat: number;
  lng: number;
  isDefault: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  language: string;
  addresses: Address[];
}
