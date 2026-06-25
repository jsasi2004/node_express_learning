const express = require('express');
const router = express.Router();
const { authRegister,authLogin, getUserByNameAndId, getUserByIdAndName, getAllUsers } = require('../controllers/users.controller');

router.post('/auth/register', authRegister);
router.post('/auth/login',authLogin);
router.get('/:id/name/:name', getUserByNameAndId);
router.get('/:id-:name', getUserByIdAndName);
router.get('/', getAllUsers);

module.exports = router;
