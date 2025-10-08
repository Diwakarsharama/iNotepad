const express = require("express");
const User = require("../models/User");
const router = express.Router();
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const Jwt = require('jsonwebtoken');
var fetchuser = require('../middleware/fetchuser'); 
const JWT_SECRET = "Imdon$chhotewala";

//Route: 1  create a user using :Pot."/api/auth/creatuser".no login requerid

router.post("/user", [
  body('name', 'Enter the valid name').isLength({ min: 3 }),
  body('email', 'Enter the valid Email').isEmail(),
  body('password', 'Password must be 5 characters').isLength({ min: 5 })
], async (req, res) => {
  let success=false;
   // If there are errors, return Bad request and the errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({success, errors: errors.array() });
  }

  try {
    // Check if user already exists
    let user = await User.findOne({ email: req.body.email });
    if (user) {
      return res.status(400).json({success, error: "Sorry, a user with this email already exists" });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const secPass = await bcrypt.hash(req.body.password, salt);

    // Create new user
    user = await User.create({
      name: req.body.name,
      email: req.body.email,
      password: secPass,
    });
    const data = {
      user: {
        id: user.id
      }
    }
    const authtoken = Jwt.sign(data, JWT_SECRET);

    success=true;
    res.json({ success,authtoken });

  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server Error");
  }
});

//Route: 2  Authenticate  a user using :Pot."/api/auth/creatuser".no login requerid
router.post("/login", [
  body('email', 'Enter the valid Email').isEmail(),
  body('password', 'Password can not be blank').exists(),
], async (req, res) => {
   let success=false;
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { email, password } = req.body;
  try {
    let user =await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "Please try to login with correct credentials" });
    }

    const passwordCompare =await bcrypt.compare(password, user.password);
    if (!passwordCompare) {
      success=false;
      return res.status(400).json({success, error: "Please try to login with correct credentials" });
    }
    const data = {
      user: {
        id: user.id
      }
    }
    const authtoken = Jwt.sign(data, JWT_SECRET);
    success=true;
    res.json({success, authtoken });

  }catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server Error");
  } 
})

//Route: 3  Get loggedin userDetails a user using :Pot."/api/auth/getuser". login requerid.
router.post("/getuser",fetchuser,  async (req, res) => {
try {
  userId=req.user.id;
     const user=await User.findById(userId).select("-password")
     res.send(user);
}catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server Error");
  } 

});
module.exports = router;
