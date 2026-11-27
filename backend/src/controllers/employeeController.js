const { ObjectId } = require('mongodb');
const { getDb } = require('../config/db');
const generateEmployeeId = require('../utils/generateEmployeeId');

// POST /api/employees
async function create(req, res, next) {
  try {
    const db = getDb();
    const {
      firstName, lastName, gender, dateOfBirth, email, phone,
      address, city, state, pinCode,
      department, designation, joiningDate,
      employmentType, employmentStatus
    } = req.body;

    // Basic validation
    if (!firstName || !lastName || !email || !phone || !department || !designation || !joiningDate) {
      return res.status(400).json({ message: 'Required fields are missing.' });
    }

    // Check for duplicate email
    const existing = await db.collection('employees').findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({ message: 'Employee with this email already exists.' });
    }

    const employeeId = await generateEmployeeId(db);
    const now = new Date();

    const employee = {
      employeeId,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      gender: gender || '',
      dateOfBirth: dateOfBirth || '',
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      address: address || '',
      city: city || '',
      state: state || '',
      pinCode: pinCode || '',
      department: department.trim(),
      designation: designation.trim(),
      joiningDate: joiningDate || '',
      employmentType: employmentType || 'Full Time',
      employmentStatus: employmentStatus || 'Active',
      createdAt: now,
      updatedAt: now
    };

    const result = await db.collection('employees').insertOne(employee);
    res.status(201).json({ ...employee, _id: result.insertedId });
  } catch (err) {
    next(err);
  }
}

// GET /api/employees
async function getAll(req, res, next) {
  try {
    const db = getDb();
    const employees = await db.collection('employees')
      .find()
      .sort({ createdAt: -1 })
      .toArray();
    res.status(200).json(employees);
  } catch (err) {
    next(err);
  }
}

// GET /api/employees/search?q=
async function search(req, res, next) {
  try {
    const db = getDb();
    const q = req.query.q ? req.query.q.trim() : '';

    if (!q) {
      const employees = await db.collection('employees').find().sort({ createdAt: -1 }).toArray();
      return res.status(200).json(employees);
    }

    const regex = new RegExp(q, 'i');
    const employees = await db.collection('employees').find({
      $or: [
        { employeeId: regex },
        { firstName: regex },
        { lastName: regex },
        { email: regex },
        { phone: regex },
        { department: regex }
      ]
    }).sort({ createdAt: -1 }).toArray();

    res.status(200).json(employees);
  } catch (err) {
    next(err);
  }
}

// GET /api/employees/:id
async function getById(req, res, next) {
  try {
    const db = getDb();
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid employee ID.' });
    }
    const employee = await db.collection('employees').findOne({ _id: new ObjectId(req.params.id) });
    if (!employee) return res.status(404).json({ message: 'Employee not found.' });
    res.status(200).json(employee);
  } catch (err) {
    next(err);
  }
}

// PUT /api/employees/:id
async function update(req, res, next) {
  try {
    const db = getDb();
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid employee ID.' });
    }

    const {
      firstName, lastName, gender, dateOfBirth, email, phone,
      address, city, state, pinCode,
      department, designation, joiningDate,
      employmentType, employmentStatus
    } = req.body;

    // Check if another employee has the same email
    if (email) {
      const existing = await db.collection('employees').findOne({
        email: email.toLowerCase().trim(),
        _id: { $ne: new ObjectId(req.params.id) }
      });
      if (existing) {
        return res.status(409).json({ message: 'Another employee with this email already exists.' });
      }
    }

    const updates = {
      ...(firstName && { firstName: firstName.trim() }),
      ...(lastName && { lastName: lastName.trim() }),
      ...(gender !== undefined && { gender }),
      ...(dateOfBirth !== undefined && { dateOfBirth }),
      ...(email && { email: email.toLowerCase().trim() }),
      ...(phone && { phone: phone.trim() }),
      ...(address !== undefined && { address }),
      ...(city !== undefined && { city }),
      ...(state !== undefined && { state }),
      ...(pinCode !== undefined && { pinCode }),
      ...(department && { department: department.trim() }),
      ...(designation && { designation: designation.trim() }),
      ...(joiningDate !== undefined && { joiningDate }),
      ...(employmentType && { employmentType }),
      ...(employmentStatus && { employmentStatus }),
      updatedAt: new Date()
    };

    const result = await db.collection('employees').findOneAndUpdate(
      { _id: new ObjectId(req.params.id) },
      { $set: updates },
      { returnDocument: 'after' }
    );

    if (!result) return res.status(404).json({ message: 'Employee not found.' });
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/employees/:id
async function remove(req, res, next) {
  try {
    const db = getDb();
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid employee ID.' });
    }
    const result = await db.collection('employees').deleteOne({ _id: new ObjectId(req.params.id) });
    if (result.deletedCount === 0) return res.status(404).json({ message: 'Employee not found.' });
    res.status(200).json({ message: 'Employee deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { create, getAll, getById, update, remove, search };
