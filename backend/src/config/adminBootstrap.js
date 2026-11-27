const bcrypt = require('bcryptjs');

async function ensureAdmin(db, { required = process.env.NODE_ENV === 'production' } = {}) {
  const users = db.collection('users');
  const rawEmail = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!rawEmail && !password) {
    const existingAdmin = await users.findOne({ role: 'admin' });
    if (existingAdmin) {
      console.log('ℹ️  Admin account already exists; skipping initial admin setup.');
      return false;
    }

    if (!required) {
      return false;
    }

    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD to create the initial admin account.');
  }

  if (!rawEmail || !password) {
    throw new Error('Set both ADMIN_EMAIL and ADMIN_PASSWORD to create the initial admin account.');
  }

  const email = rawEmail.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('ADMIN_EMAIL must be a valid email address.');
  }

  if (password.length < 12 || Buffer.byteLength(password, 'utf8') > 72) {
    throw new Error('ADMIN_PASSWORD must be at least 12 characters and no more than 72 bytes.');
  }

  const existingAccount = await users.findOne({ email });
  if (existingAccount) {
    if (existingAccount.role === 'admin') {
      const passwordMatches = existingAccount.passwordHash
        ? await bcrypt.compare(password, existingAccount.passwordHash)
        : false;
      const configuredName = process.env.ADMIN_NAME?.trim();
      const updates = {};

      if (!passwordMatches) {
        updates.passwordHash = await bcrypt.hash(password, 12);
      }
      if (configuredName && configuredName !== existingAccount.name) {
        updates.name = configuredName;
      }

      if (Object.keys(updates).length > 0) {
        await users.updateOne({ _id: existingAccount._id }, { $set: updates });
        console.log('✅ Configured admin credentials synchronized.');
        return true;
      }

      console.log('ℹ️  Configured admin account is already up to date.');
      return false;
    }
    throw new Error('ADMIN_EMAIL is already used by an account that is not an admin.');
  }

  const passwordHash = await bcrypt.hash(password, 12);

  try {
    await users.insertOne({
      name: process.env.ADMIN_NAME?.trim() || 'HR Admin',
      email,
      passwordHash,
      role: 'admin',
      createdAt: new Date()
    });
  } catch (error) {
    if (error.code === 11000) {
      const account = await users.findOne({ email });
      if (account && account.role === 'admin') {
        console.log('ℹ️  Configured admin account was created by another instance.');
        return false;
      }
    }
    throw error;
  }

  console.log('✅ Initial admin account created from environment configuration.');
  return true;
}

module.exports = ensureAdmin;
