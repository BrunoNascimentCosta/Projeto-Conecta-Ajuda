const express = require('express');
const router = express.Router();
const controller = require('../controllers/controller');
const authMiddleware = require('../middlewares/auth');

router.get('/', controller.listAll);
router.post('/', authMiddleware, controller.create);
router.put('/:id', authMiddleware,controller.update);
router.delete('/:id', authMiddleware,controller.delete);

module.exports = router;
