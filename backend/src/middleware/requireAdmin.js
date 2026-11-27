function requireAdmin(req, res, next) {
  if (process.env.DEMO_MODE === 'true' || req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'This account has read-only access.' });
  }

  next();
}

module.exports = requireAdmin;
