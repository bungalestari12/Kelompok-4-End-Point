const express = require('express');
const router = express.Router();

const {
    tampilkanPemesanan,
    cariPemesanan
} = require('../controller/pemesananController');

router.get('/', tampilkanPemesanan);
router.get('/:id', cariPemesanan);

module.exports = router;
