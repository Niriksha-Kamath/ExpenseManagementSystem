const express = require('express');

//router object
const router = express.Router();

//importing user model
const User = require('../models/userModel');
const { loginController, registerController } = require('../controllers/userController');

//routes
// POST || LOGIN 
router.post('/login', loginController);

router.post('/register', registerController);

//exporting router
module.exports = router;
