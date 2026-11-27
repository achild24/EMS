const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const requireAdmin = require('../middleware/requireAdmin');
const {
  create,
  getAll,
  getById,
  update,
  remove,
  search
} = require('../controllers/employeeController');

// All employee routes are protected
router.use(auth);

router.get('/search', search);   // must be before /:id
router.get('/', getAll);
router.post('/', requireAdmin, create);
router.get('/:id', getById);
router.put('/:id', requireAdmin, update);
router.delete('/:id', requireAdmin, remove);

module.exports = router;
