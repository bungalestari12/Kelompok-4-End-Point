const express = require('express');
const router = express.Router();

const { tambahPemesanan } = require('../controller/pemesananController');

router.post('/', tambahPemesanan);

module.exports = router;
