const router = require('express').Router();
const { createFood, searchFood, getFood } = require('../controller/foodController');



router.post('/create-foods',  createFood);
router.get('/get-food',  getFood);

module.exports = router;