const jwt = require('jsonwebtoken')


const authMiddleware = (req,res,next) => {
    console.log('inside Auth middleware');
    //  next()
//      res.status(400).json('invaild token')
const token = req.headers['authorization'].split(" ")[1]
console.log(token);
if(token){
   try {
     const jwtResponse = jwt.verify(token,process.env.JWTSECRET)
    console.log(jwtResponse);
    req.payload =  jwtResponse.userMail
    next()

   } catch (error) {
    res.status(401).json("invaild token... please login")
   }

}else{
    res.status(401).json("Authorization failed... token missing")
}


 }

module.exports = authMiddleware