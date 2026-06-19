const express = require('express');
const router = express.Router();
const controller = require('../controller/usercontroller');

router.get('/', controller.getAllUsers);
router.post('/', controller.createUsers);

module.exports = router;

