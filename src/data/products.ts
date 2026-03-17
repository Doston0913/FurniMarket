export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  category: string;
  image: string;
  description: string;
  inStock: boolean;
}

export const categories = [
  { id: 'handles', name: 'Ручки' },
  { id: 'hinges', name: 'Петли' },
  { id: 'locks', name: 'Замки' },
  { id: 'guides', name: 'Направляющие' },
  { id: 'fasteners', name: 'Крепежи' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Ручка мебельная профильная 160 мм, матовый черный',
    price: 450,
    rating: 4.8,
    category: 'handles',
    image: 'https://picsum.photos/seed/handle1/400/400',
    description: 'Стильная профильная ручка для современных кухонь и шкафов. Материал: алюминий. Покрытие: матовое.',
    inStock: true,
  },
  {
    id: '2',
    name: 'Петля накладная с доводчиком 110°',
    price: 120,
    rating: 4.9,
    category: 'hinges',
    image: 'https://picsum.photos/seed/hinge1/400/400',
    description: 'Надежная мебельная петля со встроенным амортизатором для плавного и бесшумного закрывания фасада.',
    inStock: true,
  },
  {
    id: '3',
    name: 'Замок врезной сувальдный с ручками',
    price: 1850,
    rating: 4.5,
    category: 'locks',
    image: 'https://picsum.photos/seed/lock1/400/400',
    description: 'Врезной замок повышенной секретности для входных деревянных и металлических дверей.',
    inStock: true,
  },
  {
    id: '4',
    name: 'Направляющие шариковые полного выдвижения 450 мм',
    price: 380,
    rating: 4.7,
    category: 'guides',
    image: 'https://picsum.photos/seed/guide1/400/400',
    description: 'Комплект шариковых направляющих для выдвижных ящиков. Нагрузка до 30 кг.',
    inStock: true,
  },
  {
    id: '5',
    name: 'Саморезы универсальные 4х30 мм (500 шт)',
    price: 550,
    rating: 5.0,
    category: 'fasteners',
    image: 'https://picsum.photos/seed/fastener1/400/400',
    description: 'Оцинкованные саморезы с потайной головкой для дерева, ДСП и пластика.',
    inStock: true,
  },
  {
    id: '6',
    name: 'Ручка-кнопка классическая, бронза',
    price: 210,
    rating: 4.6,
    category: 'handles',
    image: 'https://picsum.photos/seed/handle2/400/400',
    description: 'Элегантная ручка-кнопка в цвете античная бронза. Идеально подходит для классической мебели.',
    inStock: false,
  },
  {
    id: '7',
    name: 'Петля угловая 45°',
    price: 145,
    rating: 4.4,
    category: 'hinges',
    image: 'https://picsum.photos/seed/hinge2/400/400',
    description: 'Петля для угловых шкафов. Угол установки 45 градусов.',
    inStock: true,
  },
  {
    id: '8',
    name: 'Замок почтовый (кулачковый) 20 мм',
    price: 95,
    rating: 4.2,
    category: 'locks',
    image: 'https://picsum.photos/seed/lock2/400/400',
    description: 'Простой замок для почтовых ящиков, шкафчиков в раздевалках и аптечек.',
    inStock: true,
  },
  {
    id: '9',
    name: 'Направляющие скрытого монтажа с доводчиком 500 мм',
    price: 1250,
    rating: 4.9,
    category: 'guides',
    image: 'https://picsum.photos/seed/guide2/400/400',
    description: 'Премиальные направляющие скрытого монтажа. Плавное закрывание, высокая нагрузочная способность.',
    inStock: true,
  },
  {
    id: '10',
    name: 'Уголок крепежный усиленный 50х50х35 мм',
    price: 45,
    rating: 4.8,
    category: 'fasteners',
    image: 'https://picsum.photos/seed/fastener2/400/400',
    description: 'Оцинкованный крепежный уголок с ребром жесткости для соединения деревянных конструкций.',
    inStock: true,
  },
  {
    id: '11',
    name: 'Ручка рейлинг 128 мм, хром',
    price: 180,
    rating: 4.7,
    category: 'handles',
    image: 'https://picsum.photos/seed/handle3/400/400',
    description: 'Универсальная ручка-рейлинг. Покрытие: глянцевый хром.',
    inStock: true,
  },
  {
    id: '12',
    name: 'Дюбель-гвоздь 6х40 мм (100 шт)',
    price: 220,
    rating: 4.5,
    category: 'fasteners',
    image: 'https://picsum.photos/seed/fastener3/400/400',
    description: 'Нейлоновый дюбель с металлическим гвоздем-шурупом для быстрого монтажа.',
    inStock: true,
  }
];
