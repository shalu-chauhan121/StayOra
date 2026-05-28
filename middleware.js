const Listing = require("./models/listings");
const Review = require("./models/reviews");

module.exports.isLoggedIn=(req,res,next)=>{
     if(!req.isAuthenticated()){
        req.session.redirectUrl=req.originalUrl;
        req.flash("error","you must be logged in!");
        res.render('user/login');
    } else
     next();
}
module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl)
    res.locals.redirectUrl=req.session.redirectUrl;
    next();
}
module.exports.isOwner=async(req,res,next)=>{
    let {id}=req.params;
    let listing=await Listing.findById(id);
    if(res.locals.curUser && !res.locals.curUser._id.equals(listing.owner._id)){
        req.flash("error","You are not the owner of this listing!");
        return res.redirect('/listings');
    }
    next();
}
module.exports.isReviewAuthor=async(req,res,next)=>{
    let {id,reviewId}=req.params;
    let review=await Review.findById(reviewId);
    if(res.locals.curUser && !res.locals.curUser._id.equals(review.author._id)){
        req.flash("error","You are not the author of this review!");
        return res.redirect(`/listings/${id}`);
    }
    next();
}