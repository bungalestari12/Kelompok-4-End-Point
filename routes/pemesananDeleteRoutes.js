const express = require('express');
const router = express.Router();

const { hapusPemesanan } = require('../controller/pemesananController');

router.delete('/:id', hapusPemesanan);

module.exports = router;