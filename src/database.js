const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');
const fs = require('fs');
const dir = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
const db = new Database(path.join(dir, 'rentigo.db'));
db.pragma('foreign_keys = ON');
db.pragma('journal_mode = WAL');
db.exec(`
CREATE TABLE IF NOT EXISTS users (
 id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
 password TEXT NOT NULL, phone TEXT, role TEXT NOT NULL DEFAULT 'customer' CHECK(role IN ('customer','owner','admin')),
 created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS vehicles (
 id INTEGER PRIMARY KEY AUTOINCREMENT, owner_id INTEGER NOT NULL REFERENCES users(id), name TEXT NOT NULL,
 brand TEXT NOT NULL, model_year INTEGER NOT NULL, type TEXT NOT NULL CHECK(type IN ('2W','4W')),
 registration_no TEXT NOT NULL UNIQUE, fuel_type TEXT NOT NULL, transmission TEXT NOT NULL DEFAULT 'Manual',
 seats INTEGER DEFAULT 2, description TEXT, image_url TEXT, daily_price REAL NOT NULL,
 weekly_price REAL NOT NULL, monthly_price REAL NOT NULL, location TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
 availability TEXT NOT NULL DEFAULT 'available' CHECK(availability IN ('available','maintenance','unavailable')),
 created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS bookings (
 id INTEGER PRIMARY KEY AUTOINCREMENT, customer_id INTEGER NOT NULL REFERENCES users(id),
 vehicle_id INTEGER NOT NULL REFERENCES vehicles(id), start_date TEXT NOT NULL, end_date TEXT NOT NULL,
 duration_type TEXT NOT NULL CHECK(duration_type IN ('daily','weekly','monthly')),
 total_price REAL NOT NULL, status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected','active','completed','cancelled')),
 created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_booking_vehicle_dates ON bookings(vehicle_id,start_date,end_date,status);
`);
const addUser = db.prepare('INSERT OR IGNORE INTO users(name,email,password,phone,role) VALUES(?,?,?,?,?)');
addUser.run('System Administrator','admin@rentigo.com',bcrypt.hashSync('Admin123!',10),'9999999999','admin');
const owner = db.prepare('INSERT OR IGNORE INTO users(name,email,password,phone,role) VALUES(?,?,?,?,?)');
owner.run('Demo Rental Owner','owner@rentigo.com',bcrypt.hashSync('Owner123!',10),'9876543210','owner');
addUser.run('Demo Customer','customer@rentigo.com',bcrypt.hashSync('User123!',10),'9876501234','customer');
const ownerId = db.prepare("SELECT id FROM users WHERE email='owner@rentigo.com'").get().id;
const count = db.prepare('SELECT COUNT(*) AS n FROM vehicles').get().n;
if (!count) {
 const insert = db.prepare(`INSERT INTO vehicles(owner_id,name,brand,model_year,type,registration_no,fuel_type,transmission,seats,description,image_url,daily_price,weekly_price,monthly_price,location,status) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?, 'approved')`);
 insert.run(ownerId,'Activa 6G','Honda',2023,'2W','DL01AB1234','Petrol','Automatic',2,'Comfortable scooter for city travel.','https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900',500,3000,9000,'Delhi');
 insert.run(ownerId,'Classic 350','Royal Enfield',2022,'2W','DL01CD5678','Petrol','Manual',2,'Classic motorcycle for city and highway rides.','https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900',900,5500,16000,'Delhi');
 insert.run(ownerId,'Swift','Maruti Suzuki',2024,'4W','DL01EF9012','Petrol','Manual',5,'Compact hatchback suitable for city trips.','https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=900',1800,11000,32000,'Delhi');
 insert.run(ownerId,'Creta','Hyundai',2023,'4W','DL01GH3456','Diesel','Automatic',5,'Spacious SUV for family travel.','https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900',2800,17500,52000,'Delhi');
}
module.exports = db;
