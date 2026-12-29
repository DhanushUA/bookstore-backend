
const express = require('express');
const userController = require('../controllers/UserController');
const authMiddleware = require('../middlewares/authMiddleware');
const multerMiddleware = require('../middlewares/multerMiddleware');
const bookControlller = require('../controllers/bookController')

const router = new express.Router();

//  register
router.post('/register',userController.registerController)
// login
router.post('/login',userController.loginController)

//  google login
router.post('/goolge-login',userController.googleLoginController)
//  user edit

router.put('/user/:id',authMiddleware,multerMiddleware.single('picture'),userController.userEditController)

router.post('/books',authMiddleware,multerMiddleware.array('uploadImages'),bookControlller.addBookController)




module.exports = router
