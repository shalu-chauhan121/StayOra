const express=require('express');
const wrapasync = require('../utils/wrapAsync');
const User = require('../models/user');
const passport = require('passport');
const { saveRedirectUrl } = require('../middleware');
const UserControl = require('../controller/user');
const router=express.Router({mergeParams:true});

router.get("/signup",UserControl.renderSignupForm);
router.post("/signup",wrapasync(UserControl.signUp));
router.get("/login",UserControl.renderLoginForm);
router.post(
    "/login",saveRedirectUrl,
    passport.authenticate("local",{
    failureRedirect:'/user/login',
    failureFlash:true}),
    UserControl.login);
router.get('/logout',UserControl.logout);

module.exports=router;