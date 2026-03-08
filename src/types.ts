export interface Product {
  id?: string;
  name: string;
  team: string;
  price: number;
  materialOptions: string[];
  images: string[];
  stock: number;
  description: string;
  category: 'Jersey' | 'Tshirt' | 'Hoodie' | 'Oversized Tshirt';
  isLimited?: boolean;
}

export interface CustomDesign {
  team: string;
  clothingType: 'Jersey' | 'Tshirt' | 'Hoodie' | 'Oversized Tshirt';
  material: string;
  playerName: string;
  playerNumber: string;
  colors: {
    primary: string;
    secondary: string;
  };
}

export interface Order {
  id?: string;
  userId: string;
  items: any[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped';
  createdAt: string;
  whatsappMessage: string;
}

export interface Team {
  id: string;
  name: string;
  primaryColor: string;
  secondaryColor: string;
  logo: string;
  accentColor: string;
}
