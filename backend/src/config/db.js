const { MongoClient } = require('mongodb');
require('dotenv').config();

let client;
let db;

async function connect() {
  if (db) return db;
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri || mongoUri.includes('<username>') || mongoUri.includes('<password>')) {
    throw new Error('MONGODB_URI is not configured. Add your MongoDB connection string to backend/.env.');
  }
  const demoMode = process.env.DEMO_MODE === 'true';
  const demoDatabaseName = process.env.DEMO_DATABASE_NAME;
  if (demoMode && (!demoDatabaseName || !/demo/i.test(demoDatabaseName))) {
    throw new Error('DEMO_MODE requires a separate DEMO_DATABASE_NAME containing "demo".');
  }

  client = new MongoClient(mongoUri);
  await client.connect();
  db = demoMode ? client.db(demoDatabaseName) : client.db();
  console.log(`✅ MongoDB connected to database: ${db.databaseName}`);

  // Create unique indexes
  await db.collection('users').createIndex({ email: 1 }, { unique: true });
  await db.collection('employees').createIndex({ email: 1 }, { unique: true });
  await db.collection('employees').createIndex({ employeeId: 1 }, { unique: true });

  return db;
}

function getDb() {
  if (!db) throw new Error('Database not initialized. Call connect() first.');
  return db;
}

async function closeConnection() {
  if (client) {
    await client.close();
    db = null;
    client = null;
    console.log('MongoDB connection closed.');
  }
}

module.exports = { connect, getDb, closeConnection };
