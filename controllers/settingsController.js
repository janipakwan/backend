const Settings = require('../models/Settings');
const Counter = require('../models/Counter');
const Customer = require('../models/Customer');
const CustomerTransaction = require('../models/CustomerTransaction');
const Deg = require('../models/Deg');
const Expense = require('../models/Expense');
const Order = require('../models/Order');
const Party = require('../models/Party');
const PartyTransaction = require('../models/PartyTransaction');
const Payment = require('../models/Payment');

exports.getSettings = async (req, res, next) => {
  try {
    const settings = await Settings.findOne() || await Settings.create({});
    res.json({ settings });
  } catch (error) {
    next(error);
  }
};

exports.resetAllData = async (req, res, next) => {
  try {
    await Promise.all([
      Counter.deleteMany({}),
      Customer.deleteMany({}),
      CustomerTransaction.deleteMany({}),
      Deg.deleteMany({}),
      Expense.deleteMany({}),
      Order.deleteMany({}),
      Party.deleteMany({}),
      PartyTransaction.deleteMany({}),
      Payment.deleteMany({}),
    ]);

    res.json({ message: 'Tamam data kamyabi se remove (reset) kar diya gaya hai!' });
  } catch (error) {
    next(error);
  }
};

exports.updateSettings = async (req, res, next) => {
  try {
    const settings = await Settings.findOneAndUpdate(
      {},
      { $set: req.body },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
    res.json({ settings });
  } catch (error) {
    next(error);
  }
};

exports.resetAllData = async (req, res, next) => {
  try {
    await Promise.all([
      Counter.deleteMany({}),
      Customer.deleteMany({}),
      CustomerTransaction.deleteMany({}),
      Deg.deleteMany({}),
      Expense.deleteMany({}),
      Order.deleteMany({}),
      Party.deleteMany({}),
      PartyTransaction.deleteMany({}),
      Payment.deleteMany({}),
    ]);

    res.json({ message: 'Tamam data kamyabi se remove (reset) kar diya gaya hai!' });
  } catch (error) {
    next(error);
  }
};
