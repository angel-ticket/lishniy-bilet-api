const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/lishniy_bilet';

const Event = require('./models/Event');

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB Atlas');
    // Auto-seed if empty
    const count = await Event.countDocuments().catch(() => 0);
    if (count === 0) {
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
      await Event.insertMany(seedEvents);
      console.log(`Auto-seeded ${seedEvents.length} events`);
    }
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    console.log('Running in demo mode (data will not persist)');
  });

// Routes
app.use('/api/events', require('./routes/events'));
app.use('/api/tickets', require('./routes/tickets'));
app.use('/api/users', require('./routes/users'));
app.use('/api/leads', require('./routes/leads'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/stats', require('./routes/stats'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// Root
app.get('/', (req, res) => {
  res.json({ 
    name: 'Лишний Билет API', 
    version: '1.0.0',
    status: 'running'
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
