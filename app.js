if(process.env.NODE_ENV!="production"){
    require('dotenv').config();
}
const express=require('express');
const app=express();
const mongoose=require('mongoose');
const path=require('path');
const methodOverride=require('method-override');
const ejsMate=require('ejs-mate');
const listings=require('./routes/listings');
const reviews=require('./routes/reviews');
const user=require('./routes/user');
const User=require('./models/user');
const session=require('express-session');
const MongoStore = require('connect-mongo').default;
const flash=require('connect-flash');
const passport=require('passport');
const LocalStrategy=require('passport-local');
const multer  = require('multer');
let dburl=process.env.ATLASDB_URL;


// mongoose.connect('mongodb://127.0.0.1:27017/StayOra')
//   .then(() => console.log('Connected!'));

mongoose.connect(dburl)
  .then(() => console.log('Connected!'));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use(methodOverride('_method'));
app.engine("ejs",ejsMate);
// app.use("/uploads", express.static("uploads"));

let port=8080;

app.listen(port,()=>{
    console.log(`app is listening at port ${port}`);
});

const store=MongoStore.create(
    {
     mongoUrl:dburl,
     crypto:{
        secret:process.env.SECRET_CODE,
     },
     touchAfter:24*3600,
    }
);
store.on("error", function (e) {
    console.log("SESSION STORE ERROR", e);
});
const sessionOptions={
    store,
  secret:process.env.SECRET_CODE,
  resave: false,
  saveUninitialized: true,
  cookie:{
   expires:Date.now()+7*24*60*60*1000,
   maxAge:7*24*60*60*1000,
   httpOnly:true
  },
}
app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.curUser=req.user;
    next();
});

app.use("/listings",listings);
app.use("/listings/:id/reviews",reviews);
app.use("/user",user);

app.use((req,res)=>{
    res.status(404).render("./listings/pageNotFound");
});

//error handling middleware 
app.use((err,req,res,next)=>{
    let {status=500,message="an error occured"}=err;
    console.log(message);
    res.status(status).render("error",{message});
});