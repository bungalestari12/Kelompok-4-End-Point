const express = require('express');
const router = express.Router();

const { ubahPemesanan } = require('../controller/pemesananController');

router.put('/:id', ubahPemesanan);

module.exports = router;
