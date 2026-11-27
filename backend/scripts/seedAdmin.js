require('dotenv').config();
const { MongoClient } = require('mongodb');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI is not set in .env');
  process.exit(1);
}

(async () => {
  const client = new MongoClient(MONGODB_URI);

  try {
    await client.connect();
    const db = client.db();
    console.log(`✅ Connected to MongoDB: ${db.databaseName}`);

    const users = db.collection('users');

    // Create unique index
    await users.createIndex({ email: 1 }, { unique: true });

    const adminEmail = 'admin@ems.com';
    const passwordHash = await bcrypt.hash('Admin@123', 12);

    await users.updateOne(
      { email: adminEmail },
      {
        $set: {
          name: 'HR Admin',
          email: adminEmail,
          passwordHash,
          role: 'admin'
        },
        $setOnInsert: {
          createdAt: new Date()
        }
      },
      { upsert: true }
    );

    console.log('✅ Admin user created successfully!');
    console.log('   Email   : admin@ems.com');
    console.log('   Password: Admin@123');
    console.log('   Role    : admin');
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
  } finally {
    await client.close();
    process.exit(0);
  }
})();
