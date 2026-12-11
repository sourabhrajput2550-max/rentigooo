const express = require('express');
const session = require('express-session');
const SQLiteStore = require('connect-sqlite3')(session);
const helmet = require('helmet');
const path = require('path');
const db = require('./src/database');
const authRoutes = require('./src/routes/auth');
const vehicleRoutes = require('./src/routes/vehicles');
const bookingRoutes = require('./src/routes/bookings');
const adminRoutes = require('./src/routes/admin');
const { apiError } = require('./src/middleware/auth');

const app = express();
if (process.env.NODE_ENV === 'production') app.set('trust proxy', 1);
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const fs = require('fs');
fs.mkdirSync(DATA_DIR, { recursive: true });
const PORT = process.env.PORT || 3000;
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  store: new SQLiteStore({ db: 'sessions.db', dir: DATA_DIR }),
  secret: process.env.SESSION_SECRET || 'replace-this-development-secret-before-deployment',
  resave: false, saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 1000 * 60 * 60 * 8 }
}));
app.use('/api/auth', authRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/admin', adminRoutes);
app.get('/api/health', (req, res) => res.json({ status: 'ok', app: 'RentiGo' }));
app.use(express.static(path.join(__dirname, 'public')));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.use(apiError);

app.listen(PORT, () => {
  console.log(`RentiGo is running at http://localhost:${PORT}`);
  console.log('Demo accounts: admin@rentigo.com / Admin123!, owner@rentigo.com / Owner123!, customer@rentigo.com / User123!');
});
