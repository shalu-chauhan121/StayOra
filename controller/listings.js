const Listing = require("../models/listings");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.mapToken;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index=async (req,res)=>{
    let listings=await Listing.find();
    if(!listings) throw new ExpressError(401,"Listing not found");
   res.render('listings/index',{listings});
}
module.exports.renderListingForm=(req,res)=>{
    res.render("listings/new");
}
module.exports.renderListing=async(req,res)=>{ 
    let {id}=req.params;
    let listing=await Listing.findById(id).
    populate({
        path:"reviews",
        populate:{
        path:"author"
    }
    }).
    populate("owner");
    if(!listing){
        req.flash("error","The listing you requested for does not exist.");
        res.redirect("/listings");
    } else {
    res.render("listings/show",{listing});
}
}

module.exports.createListing=async(req,res)=>{
  let response=await geocodingClient.forwardGeocode({
  query: req.body.listing.location,
  limit: 1
})
  .send()
    let newListing=new Listing(req.body.listing);
    newListing.owner=req.user._id;
    let url=req.file.path;
    let filename=req.file.filename;
    newListing.image={url,filename};
    newListing.owner=req.user._id;
    newListing.geometry=response.body.features[0].geometry
    await newListing.save();
    req.flash("success","New listing created");
    res.redirect("/listings");
}
module.exports.renderEditForm=async(req,res)=>{
    let {id}=req.params;
    let listing=await Listing.findById(id);
   if(!listing){
        req.flash("error","The listing you requested for does not exist.");
        res.redirect("/listings");
    } else    
    res.render("listings/edit",{listing});
}
module.exports.editListing=async(req,res)=>{
    let {id}=req.params;
   let listing=await Listing.findByIdAndUpdate(id,{...req.body.listing},{runValidators:true,new:true});
   if(typeof req.file!== "undefined"){
       let url=req.file.path;
       let filename=req.file.filename;
       listing.image={url,filename};
    await listing.save();
   }
    if(!listing){
      req.flash("error","The listing you requested for does not exist !!!");
      res.redirect("/listings");
    }
    else {
      req.flash("success","listing updated");
      res.redirect(`/listings/${id}`);
    }
}
module.exports.destroyListing=async(req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("error","Listing Deleted");
    res.redirect("/listings");
}
