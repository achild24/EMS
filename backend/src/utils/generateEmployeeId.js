const { getDb } = require('../config/db');

async function generateEmployeeId(db) {
  // Count existing employees to build a sequential ID
  const count = await db.collection('employees').countDocuments();
  const paddedNum = String(count + 1).padStart(4, '0');
  return `EMP${paddedNum}`;
}

module.exports = generateEmployeeId;
