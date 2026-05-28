const express=require('express');
const router=express.Router({mergeParams:true});
const Listing=require('../models/listings');
const Review=require('../models/reviews');
const wrapasync=require('../utils/wrapAsync');
const ExpressError=require('../utils/ExpressError');
const { isLoggedIn, isReviewAuthor } = require('../middleware');
const ReviewController = require('../controller/reviews');

router.get('/',ReviewController.getReview);
router.get('/:reviewId',ReviewController.getReview);

router.post("/",isLoggedIn,wrapasync(ReviewController.createReview));
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapasync(ReviewController.destroyReview));
module.exports=router;