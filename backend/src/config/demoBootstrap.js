const bcrypt = require('bcryptjs');

async function ensureDemoUser(db) {
  const rawEmail = process.env.DEMO_EMAIL;
  const password = process.env.DEMO_PASSWORD;

  if (!rawEmail || !password) {
    throw new Error('Set DEMO_EMAIL and DEMO_PASSWORD when DEMO_MODE is enabled.');
  }

  const email = rawEmail.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('DEMO_EMAIL must be a valid email address.');
  }

  if (password.length < 12 || Buffer.byteLength(password, 'utf8') > 72) {
    throw new Error('DEMO_PASSWORD must be at least 12 characters and no more than 72 bytes.');
  }

  const users = db.collection('users');
  const existing = await users.findOne({ email });
  if (existing) {
    if (existing.role !== 'demo') {
      throw new Error('DEMO_EMAIL is already used by a non-demo account in the demo database.');
    }

    const passwordMatches = existing.passwordHash
      ? await bcrypt.compare(password, existing.passwordHash)
      : false;
    if (!passwordMatches) {
      await users.updateOne(
        { _id: existing._id },
        { $set: { passwordHash: await bcrypt.hash(password, 12) } }
      );
      console.log('✅ Demo account password synchronized.');
    } else {
      console.log('ℹ️  Demo account is already up to date.');
    }
    return;
  }

  try {
    await users.insertOne({
      name: process.env.DEMO_NAME?.trim() || 'Showcase Demo',
      email,
      passwordHash: await bcrypt.hash(password, 12),
      role: 'demo',
      createdAt: new Date()
    });
  } catch (error) {
    if (error.code === 11000) {
      const account = await users.findOne({ email });
      if (account && account.role === 'demo') {
        console.log('ℹ️  Demo account was created by another instance.');
        return;
      }
    }
    throw error;
  }

  console.log('✅ Read-only demo account created.');
}

async function seedDemoEmployees(db) {
  const employees = db.collection('employees');
  if (await employees.countDocuments() > 0) return;

  const now = new Date();
  const sampleEmployees = [
    {
      employeeId: 'EMP0001', firstName: 'Alex', lastName: 'Rivera', gender: 'Non-binary',
      dateOfBirth: '1992-04-14', email: 'alex.rivera@example.invalid', phone: '000-000-0101',
      address: '100 Sample Street', city: 'Sample City', state: 'Demo State', pinCode: '000001',
      department: 'Engineering', designation: 'Product Engineer', joiningDate: '2022-01-10',
      employmentType: 'Full Time', employmentStatus: 'Active', createdAt: now, updatedAt: now
    },
    {
      employeeId: 'EMP0002', firstName: 'Jamie', lastName: 'Chen', gender: 'Female',
      dateOfBirth: '1990-08-22', email: 'jamie.chen@example.invalid', phone: '000-000-0102',
      address: '200 Example Avenue', city: 'Sample City', state: 'Demo State', pinCode: '000002',
      department: 'Design', designation: 'UX Designer', joiningDate: '2021-06-07',
      employmentType: 'Full Time', employmentStatus: 'Active', createdAt: now, updatedAt: now
    },
    {
      employeeId: 'EMP0003', firstName: 'Sam', lastName: 'Patel', gender: 'Male',
      dateOfBirth: '1988-12-03', email: 'sam.patel@example.invalid', phone: '000-000-0103',
      address: '300 Demo Road', city: 'Example Town', state: 'Demo State', pinCode: '000003',
      department: 'Human Resources', designation: 'HR Specialist', joiningDate: '2020-03-16',
      employmentType: 'Full Time', employmentStatus: 'Active', createdAt: now, updatedAt: now
    },
    {
      employeeId: 'EMP0004', firstName: 'Taylor', lastName: 'Morgan', gender: 'Female',
      dateOfBirth: '1995-02-11', email: 'taylor.morgan@example.invalid', phone: '000-000-0104',
      address: '400 Fictional Lane', city: 'Example Town', state: 'Demo State', pinCode: '000004',
      department: 'Marketing', designation: 'Marketing Coordinator', joiningDate: '2023-09-04',
      employmentType: 'Contract', employmentStatus: 'Active', createdAt: now, updatedAt: now
    },
    {
      employeeId: 'EMP0005', firstName: 'Jordan', lastName: 'Lee', gender: 'Male',
      dateOfBirth: '1985-06-29', email: 'jordan.lee@example.invalid', phone: '000-000-0105',
      address: '500 Placeholder Way', city: 'Demo City', state: 'Demo State', pinCode: '000005',
      department: 'Finance', designation: 'Financial Analyst', joiningDate: '2019-11-18',
      employmentType: 'Part Time', employmentStatus: 'Inactive', createdAt: now, updatedAt: now
    }
  ];

  await employees.insertMany(sampleEmployees);
  console.log('✅ Fictional demo employee records created.');
}

module.exports = { ensureDemoUser, seedDemoEmployees };
