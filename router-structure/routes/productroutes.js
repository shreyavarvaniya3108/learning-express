const express = require('express');
const router = express.Router();
const productcontroller = require('../controller/productcontroller');

router.get('/',productcontroller.getAllProduct);
router.post('/',productcontroller.createproduct);

module.exports = router;