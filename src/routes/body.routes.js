const express = require('express');
const router = express.Router();
const { getBody } = require('../controllers/body.controller');

router.get('/', getBody);

module.exports = router;
