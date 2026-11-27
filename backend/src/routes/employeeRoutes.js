const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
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
router.post('/', create);
router.get('/:id', getById);
router.put('/:id', update);
router.delete('/:id', remove);

module.exports = router;
