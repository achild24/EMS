require('dotenv').config();
const { connect, closeConnection } = require('../src/config/db');
const ensureAdmin = require('../src/config/adminBootstrap');

(async () => {
  try {
    const db = await connect();
    await ensureAdmin(db, { required: true });
  } catch (err) {
    console.error('❌ Admin setup failed:', err.message);
    process.exitCode = 1;
  } finally {
    await closeConnection();
  }
})();
