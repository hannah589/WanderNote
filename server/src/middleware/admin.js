// Middleware file to test if user is an admin
// This will help secure routes for admin only access.

function admin(req, res, next){
  //check if user is logged in
  //this middleware needs to run after auth, to decode user from the token, set by auth middleware using the decode token
  console.log(req.user);

  if(!req.user.isAdmin){
    return res.status(403).json({ msg: 'Access Denied'});//return error if not admin
  }
  next();
}

module.exports = admin;