const express = require('express');
const { createWatch, getAllWatch,getWatchById, updateWatch, deleteWatch } = require('../controller/watch.controller');
const protect = require('../middleware/auth.middleware');
const router = express.Router();

router.post('/', protect, createWatch);
router.get('/', getAllWatch);
router.get('/:id',getWatchById);
router.put('/:id', protect, updateWatch);
router.delete('/:id', protect, deleteWatch);

module.exports = router;