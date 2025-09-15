export interface Ingredient {
  id: string;
  name: string;
  price: number;
  image: string;
  available: boolean;
  category: 'base' | 'protein' | 'topping' | 'sauce';
  description: string;
  doubled?: boolean;
  quantity?: number;
}

export interface Salade {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  ingredients: Ingredient[];
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  ingredients?: Ingredient[];
}
