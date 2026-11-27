const { getDb } = require('../config/db');

// GET /api/dashboard
async function getStats(req, res, next) {
  try {
    const db = getDb();

    const total = await db.collection('employees').countDocuments();
    const active = await db.collection('employees').countDocuments({ employmentStatus: 'Active' });
    const inactive = await db.collection('employees').countDocuments({ employmentStatus: 'Inactive' });
    const resigned = await db.collection('employees').countDocuments({ employmentStatus: 'Resigned' });

    const recent = await db.collection('employees')
      .find()
      .sort({ createdAt: -1 })
      .limit(5)
      .toArray();

    res.status(200).json({ total, active, inactive, resigned, recent });
  } catch (err) {
    next(err);
  }
}

module.exports = { getStats };
