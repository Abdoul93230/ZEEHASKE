
import { Product, Collection } from './types';

export const WHATSAPP_NUMBER = "225000000000"; 
export const CURRENCY = "FCFA";

export const formatPrice = (price: number) => {
  return price.toLocaleString('fr-FR') + ' ' + CURRENCY;
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Manchette Émeraude Royale',
    collection: 'Héritage Royal',
    price: 2250000,
    materials: 'Or 24k & Émeraudes de Colombie',
    description: 'Une pièce d\'exception sculptée à la main pour une élégance souveraine.',
    story: 'Inspiré par les parures des reines, ce bracelet incarne la puissance et la grâce éternelle.',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1200'
    ],
    details: ['Émeraudes certifiées', 'Finition brossée or', 'Édition limitée'],
    dimensions: '16.5cm',
    clasp: 'Invisible à pression',
    status: 'Pièce Unique'
  },
  {
    id: '2',
    name: 'Collier Goutte de Lune',
    collection: 'Aura Céleste',
    price: 3400000,
    materials: 'Platine & Diamants Poire',
    description: 'La quintessence de la pureté lumineuse capturée dans le platine.',
    story: 'Chaque diamant est disposé pour refléter la lumière de la pleine lune sur l\'océan.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1512163143273-bde0e3cc7407?auto=format&fit=crop&q=80&w=1200'
    ],
    details: ['Diamants D-IF', 'Poids total 3.5ct', 'Chaîne ajustable'],
    dimensions: '45cm',
    clasp: 'Mousqueton signature',
    status: 'Édition Limitée'
  },
  {
    id: '3',
    name: 'Bague Saphir de Ceylan',
    collection: 'Héritage Royal',
    price: 1850000,
    materials: 'Or Blanc & Saphir de Ceylan',
    description: 'Un bleu profond capturé dans un écrin de lumière infinie.',
    story: 'Le saphir central semble contenir toute la profondeur d\'une nuit d\'été.',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1588444839799-eb0c561fc18a?auto=format&fit=crop&q=80&w=1200'
    ],
    details: ['Saphir 2.2ct', 'Pavage diamants', 'Or blanc 18k'],
    dimensions: 'Taille 54',
    clasp: 'N/A',
    status: 'Dernier Exemplaire'
  },
  {
    id: '4',
    name: 'Aurore Bracelet Jonc',
    collection: 'Aura Céleste',
    price: 1200000,
    materials: 'Or Rose & Nacre Rose',
    description: 'La douceur du matin à votre poignet, une caresse de nacre et d\'or.',
    story: 'L\'association de l\'or rose et de la nacre évoque les premières lueurs de l\'aube.',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=1200'
    ],
    details: ['Nacre véritable', 'Or rose 18k', 'Empilable'],
    dimensions: 'Taille M',
    clasp: 'Jonc ouvert',
    status: 'Édition Limitée'
  },
  {
    id: '5',
    name: 'Chronographe Éclat Noir',
    collection: 'Héritage Royal',
    price: 8500000,
    materials: 'Titane & Or Noir',
    description: 'Une fusion technologique et artisanale sans précédent.',
    story: 'Conçue pour ceux qui exigent la précision du temps alliée à l\'élégance.',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=1200'
    ],
    details: ['Mouvement manufacture', 'Réserve 80h', 'Étanche 100m'],
    dimensions: '42mm',
    clasp: 'Boucle déployante',
    status: 'Pièce Unique'
  },
  {
    id: '6',
    name: 'Collier Solaire Or',
    collection: 'Aura Céleste',
    price: 4200000,
    materials: 'Or Jaune 18k & Diamants',
    description: 'Un rayonnement éternel capturé dans une géométrie parfaite.',
    story: 'Inspiré par le soleil zénithal des savanes africaines.',
    image: 'https://images.unsplash.com/photo-1512163143273-bde0e3cc7407?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1512163143273-bde0e3cc7407?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=1200'
    ],
    details: ['Or jaune éthique', 'Diamants de 1ct', 'Fermoir signature'],
    dimensions: '42cm',
    clasp: 'Mousqueton secret',
    status: 'Édition Limitée'
  },
  {
    id: '7',
    name: 'Bague Rubis Passion',
    collection: 'Héritage Royal',
    price: 2100000,
    materials: 'Or Rose & Rubis de Birmanie',
    description: 'Le feu de la passion dans un écrin de tendresse.',
    story: 'Le rubis central évoque le cœur battant de la terre.',
    image: 'https://images.unsplash.com/photo-1588444839799-eb0c561fc18a?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1588444839799-eb0c561fc18a?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=1200'
    ],
    details: ['Rubis non traité', 'Sertissage invisible', 'Or rose 750/1000'],
    dimensions: 'Taille 52',
    clasp: 'N/A',
    status: 'Pièce Unique'
  },
  {
    id: '8',
    name: 'Bracelet Rivière Diamants',
    collection: 'Aura Céleste',
    price: 6500000,
    materials: 'Or Blanc & Diamants Brillant',
    description: 'Un flot ininterrompu de lumière pure.',
    story: 'Chaque diamant est sélectionné pour son éclat exceptionnel.',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1200',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=1200'
    ],
    details: ['Poids total 12ct', 'Pureté VVS1', 'Sécurité double'],
    dimensions: '17cm',
    clasp: 'Fermoir à cliquet',
    status: 'Édition Limitée'
  }
];
