const users =  require("../models/userModel")
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
//  register
exports.registerController = async (req,res)=>{
    console.log("inside register control");
    console.log(req.body);

    const {username,email,password} = req.body
    //  cehck eail is in db
    const existingUser = await users.findOne({email})
    //  if presnt send response as please login
    if(existingUser){
    // if present , send response as please login
    res.status(409).json("User already exists, please login")
    }else{
    // if not , add all details to db ,send response as newly inserted document details
   let encryptedPassword = await bcrypt.hash(password,10)
   const newUser = await users.create({
    username,email,password:encryptedPassword
   })
   res.status(201).json(newUser)
   }
    //  if not, add all details to db, send response as newly inserted document details


}

// login

exports.loginController = async (req,res)=>{
    console.log("inside register control");
    console.log(req.body);
    const {email,password} = req.body
    //  cehck eail is in db
    const existingUser = await users.findOne({email})
    //  if presnt send response as please login
    if(existingUser){
    // if present , send response as please login
    const isPasswordMatch = await bcrypt.compare(password,existingUser.password)
    if(isPasswordMatch){
        const token = jwt.sign({userMail:email,role:existingUser.role},process.env.JWTSECRET)
        res.status(200).json({
        user:existingUser,token
        })

    }else{
         res.status(409).json("invalid email / password")
   }
    //  if not, add all details to db, send response as newly inserted document details
}else{
   res.status(409).json("Invalid email please login to access bookstore")
   }

}

//  google login
exports.googleLoginController = async(req,res)=>{
    console.log('inside google login');
    const {email,password,username,picture} = req.body
    const existingUser = await users.findOne({email})
    if(existingUser){
        // if present
        const token = jwt.sign({usermail:existingUser.email,role:existingUser.role},process.env.JWTSECRET)
        res.status(200).json({user:existingUser,token})
    }else{
        let encryptedPassword = await bcrypt.hash(password,10)
        const newUser = await users.create({
            username,email,password:encryptedPassword,picture

        })
        const token = jwt.sign({usermail:newUser.email,role:newUser.role},process.env.JWTSECRET)
       res.status(200).json({user:newUser,token})
    }
}

// user edit
exports.userEditController = async (req,res) => {
    console.log("inside Editcontroller");
    // console.log(req.body);
    // console.log(req.file);
    // console.log(req.payload);
    // console.log(req.params);
  const {id} = req.params
  const email = req.payload
  const {username,password,bio,picture,role} = req.body
  const encryptedPassword = await bcrypt.hash(password,10)
  const updatedPicture = req.file?req.file.filename:picture
  const updateUser = await users.findByIdAndUpdate({_id:id},{
    username,email,password:encryptedPassword,picture:updatedPicture,bio,role
  },{new:true})
  res.status(200).json(updateUser)
}


// admin edit
