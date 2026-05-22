const mongoose = require('mongoose');
const Event = require('./models/Event');

const MONGODB_URI = process.env.MONGODB_URI;

const seedEvents = [
  { title: 'Hans Zimmer — Live', location: 'Санкт-Петербург', date: '24 мая', time: '19:00', venue: 'СКА Арена', image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&h=250&fit=crop', category: 'Концерты', description: 'Легендарный композитор исполнит хиты из кинофильмов', country: 'ru' },
  { title: 'Мюзикл «Парфюмер»', location: 'Москва', date: '21 мая', time: '19:30', venue: 'Театр Романтика', image: 'https://images.unsplash.com/photo-1514306191717-452ec28c7874?w=400&h=250&fit=crop', category: 'Театры', description: 'Мюзикл по роману Патрика Зюскинда', country: 'ru' },
  { title: 'Полина Гагарина', location: 'Уфа', date: '24 мая', time: '20:00', venue: 'Конгресс-холл', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&h=250&fit=crop', category: 'Концерты', description: 'Сольный концерт с новой программой', country: 'ru' },
  { title: 'Иванушки International', location: 'Красноярск', date: '24 мая', time: '19:00', venue: 'Дворец культуры', image: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=400&h=250&fit=crop', category: 'Концерты', description: 'Лучшие хиты за 30 лет', country: 'ru' },
  { title: 'Thomas Mraz', location: 'Москва', date: '23 мая', time: '20:00', venue: 'Клуб 1930', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=250&fit=crop', category: 'Концерты', description: 'Сольный концерт', country: 'ru' },
  { title: '«Гамлет» — Дмитрий Бикбаев', location: 'Москва', date: '20 мая', time: '19:00', venue: 'Театр им. Маяковского', image: 'https://images.unsplash.com/photo-1503095395645-2ba-ee29c7e7e74?w=400&h=250&fit=crop', category: 'Театры', description: 'Классическая трагедия Шекспира', country: 'ru' },
  { title: 'Stand Up: Баттл комиков', location: 'Москва', date: '25 мая', time: '20:00', venue: 'Клуб StandUp', image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=400&h=250&fit=crop', category: 'Стендап', description: 'Битва лучших стендаперов', country: 'ru' },
  { title: 'Выставка «Ван Гог. Ожившие полотна»', location: 'Санкт-Петербург', date: 'до 30 июня', time: '10:00-22:00', venue: 'Манеж', image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=400&h=250&fit=crop', category: 'Выставки', description: 'Мультимедийная выставка', country: 'ru' },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Check if events already exist
    const count = await Event.countDocuments();
    if (count > 0) {
      console.log(`Database already has ${count} events. Skipping seed.`);
      process.exit(0);
    }

    await Event.insertMany(seedEvents);
    console.log(`✅ Seeded ${seedEvents.length} events`);
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
}

seed();
