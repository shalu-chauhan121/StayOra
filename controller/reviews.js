const Listing = require("../models/listings");
const Review = require("../models/reviews");

module.exports.getReview=(req,res)=>{
    let {id}=req.params;
    res.redirect(`/listings/${id}`);
}
module.exports.createReview=async(req,res)=>{
    let {id}=req.params;
    let listing=await Listing.findById(id);
    if(!listing){
        req.flash("error","The listing you requested for does not exist.");
        res.redirect("/listings");
    }
    let {review}=req.body;
    let newreview=new Review(review);
    newreview.author=req.user;
    await newreview.save();
    listing.reviews.push(newreview);
    await listing.save();
    req.flash("success","New review added.");
    res.redirect(`/listings/${id}`);
}
module.exports.destroyReview=async(req,res)=>{
    let {id,reviewId}=req.params;
    await Listing.findByIdAndUpdate(id,{$pull:{reviews:{_id:reviewId}}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("error","Review deleted");
    res.redirect(`/listings/${id}`);
}