const express = require('express');
const { protect } = require('../middleware/auth');
const { validateCustomer } = require('../middleware/validate');
const { getCustomers, getCustomer, createCustomer, updateCustomer, deleteCustomer } = require('../controllers/customerController');

const router = express.Router();
router.use(protect);
router.route('/').get(getCustomers).post(validateCustomer, createCustomer);
router.route('/:id').get(getCustomer).put(validateCustomer, updateCustomer).delete(deleteCustomer);

module.exports = router;
