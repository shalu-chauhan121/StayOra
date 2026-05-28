const User = require("../models/user");

module.exports.renderSignupForm=(req,res)=>{
    res.render('user/signup');
}
module.exports.signUp=async(req,res,next)=>{
  try{
    let{username,email,password}=req.body;
    let newUser=new User({
        username:username,
        email:email,
    });
    await User.register(newUser,password);
    req.login(newUser,(err)=>{
      if(err) return next(err);
    req.flash("success","Welcome to StayOra.");
    res.redirect("/listings");
    });
  }catch(e){
    req.flash("error",e.message);
    res.redirect("/user/signup");
  };
}
module.exports.renderLoginForm=(req,res)=>{
    res.render("user/login");
}
module.exports.login=async(req,res)=>{
     req.flash("success","Welcome back to StayOra");
     let redirectUrl=(res.locals.redirectUrl?res.locals.redirectUrl:'/listings');
     res.redirect(redirectUrl);
}
module.exports.logout=(req,res,next)=>{
  req.logout((err)=>{
    if(err) return next(err);
  req.flash("success","You are logged out!");
  res.redirect("/listings");
  });
}