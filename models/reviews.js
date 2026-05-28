const { required } = require('joi');
const  mongoose=require('mongoose');
const User = require('./user');
const reviewSchema=new mongoose.Schema({
    rating:{
        type:Number,
        min:1,
        max:5,
        required:true,
    },
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    },
    comment:{
        type:String,
        required:true,
    }
});
const Review=mongoose.model("Review",reviewSchema);
module.exports=Review;