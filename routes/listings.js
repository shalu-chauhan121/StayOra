const express=require('express');
const router=express.Router({mergeParams:true});
const Listing=require('../models/listings');
const Review=require('../models/reviews');
const wrapasync=require('../utils/wrapAsync');
const ExpressError=require('../utils/ExpressError');
const {isLoggedIn, isOwner} = require('../middleware');
const ListingController = require('../controller/listings');
const multer  = require('multer');
const {storage,cloudinary}=require("../cloudconfig.js");

const upload = multer({dest:'uploads/' });
// const upload = multer({storage });

router.get("/testCloud", async (req, res) => {
    try {
        const result = await cloudinary.uploader.upload(
            "https://res.cloudinary.com/demo/image/upload/sample.jpg"
        );

        console.log(result);

        res.send(result.secure_url);
    } catch (err) {
        console.log(err);
        res.send(err.message);
    }
});

router.route("/")
.get(wrapasync(
    ListingController.index
))
.post(isLoggedIn,
     upload.single('listing[image]'),
    wrapasync(
    ListingController.
    createListing
));
// .post(upload.single('listing[image]'),(req,res)=>{
//   res.send(req.file);
//   // console.log(JSON.stringify(req.file,null,2));
//   console.log(req.file.path); 
// });

router.get("/select",(req,res)=>{
    res.render("listings/comingSoon");
});
router.get("/search",(req,res)=>{
    res.render("listings/comingSoon");
});

router.get("/new",
    isLoggedIn,
    ListingController
    .renderListingForm
);
router.route("/:id")
.get(wrapasync(
    ListingController.
    renderListing
))
.put(
    isLoggedIn,
    isOwner,
    upload.single('listing[image]'),
    wrapasync(
        ListingController.
        editListing
))
.delete(
    isLoggedIn,
    isOwner,
    wrapasync(
        ListingController.
        destroyListing
));

router.get("/:id/edit",
    isLoggedIn,
    isOwner,
    wrapasync(
        ListingController.
        renderEditForm
));
module.exports=router;