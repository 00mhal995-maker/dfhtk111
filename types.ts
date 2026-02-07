export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string; // Current selling price
  originalPrice?: string; // Price before discount (optional)
  category: string;
  image?: string;
  popular?: boolean;
  available?: boolean; // Stock status
}

export interface Category {
  id: string;
  name: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export enum ViewState {
  HOME = 'HOME',
  MENU = 'MENU',
  ABOUT = 'ABOUT',
  GALLERY = 'GALLERY',
  CONTACT = 'CONTACT',
  ADMIN_LOGIN = 'ADMIN_LOGIN',
  ADMIN_DASHBOARD = 'ADMIN_DASHBOARD'
}