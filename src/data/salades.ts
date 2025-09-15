import { Salade } from '../types/types';
import { ingredients } from './ingredients';

export const salades: Salade[] = [
  {
    id: '1',
    name: 'Salade César',
    price: 12.90,
    image: 'https://images.pexels.com/photos/1211887/pexels-photo-1211887.jpeg',
    description: 'Notre classique salade César avec du poulet grillé, de la salade romaine, des croûtons et notre sauce maison.',
    ingredients: [
      ingredients.find(i => i.name === 'Salade romaine')!,
      ingredients.find(i => i.name === 'Poulet grillé')!,
      ingredients.find(i => i.name === 'Tomates cerises')!,
      ingredients.find(i => i.name === 'Œufs durs')!,
      ingredients.find(i => i.name === 'Sauce césar')!,
    ]
  },
  {
    id: '2',
    name: 'Bowl Méditerranéen',
    price: 13.90,
    image: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg',
    description: 'Un savoureux mélange d\'ingrédients méditerranéens avec quinoa, feta, concombre et notre vinaigrette maison.',
    ingredients: [
      ingredients.find(i => i.name === 'Épinards')!,
      ingredients.find(i => i.name === 'Concombre')!,
      ingredients.find(i => i.name === 'Tomates cerises')!,
      ingredients.find(i => i.name === 'Feta')!,
      ingredients.find(i => i.name === 'Huile d\'olive')!,
    ]
  },
  {
    id: '3',
    name: 'Bowl Saumon Avocat',
    price: 14.90,
    image: 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg',
    description: 'Une combinaison délicieuse de saumon frais, d\'avocat crémeux et de riz brun pour une salade équilibrée.',
    ingredients: [
      ingredients.find(i => i.name === 'Riz brun')!,
      ingredients.find(i => i.name === 'Saumon')!,
      ingredients.find(i => i.name === 'Avocat')!,
      ingredients.find(i => i.name === 'Concombre')!,
      ingredients.find(i => i.name === 'Vinaigrette balsamique')!,
    ]
  },
  {
    id: '4',
    name: 'Bowl Végétalien',
    price: 11.90,
    image: 'https://images.pexels.com/photos/1211887/pexels-photo-1211887.jpeg',
    description: 'Un bowl 100% végétal avec du tofu mariné, des épinards frais et une variété de légumes de saison.',
    ingredients: [
      ingredients.find(i => i.name === 'Épinards')!,
      ingredients.find(i => i.name === 'Tofu')!,
      ingredients.find(i => i.name === 'Avocat')!,
      ingredients.find(i => i.name === 'Tomates cerises')!,
      ingredients.find(i => i.name === 'Huile d\'olive')!,
    ]
  },
];
