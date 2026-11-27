require('dotenv').config();
const { connect } = require('./src/config/db');
const ensureAdmin = require('./src/config/adminBootstrap');
const app = require('./src/app');

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    const db = await connect();
    await ensureAdmin(db);
    app.listen(PORT, () => {
      console.log(`🚀 EMS Backend running at http://localhost:${PORT}`);
      console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err.message);
    process.exit(1);
  }
})();
