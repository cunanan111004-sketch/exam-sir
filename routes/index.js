const express=require('express');
const router=express.Router();
const userController=require('../controllers/userController');

//Routes to get all user
router.get('/enrollments', userController.getAllStudent);

//Routes to create a new user
router.post('/enrollments', userController.createStudent);


module.exports=router; 