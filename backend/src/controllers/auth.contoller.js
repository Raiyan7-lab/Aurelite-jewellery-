const express = require("express");
const userModel = require("../models/user.model");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");

async function RegisterController(req, res) {
  const { username, email, password, bio, profile_pic } = req.body;
  console.log(req.body);
  const checkIfUserAlreadyExists = await userModel.findOne({
    $or: [{ username: username }, { email: email }],
  });

  if (checkIfUserAlreadyExists) {
    return res.status(409).json({
      message: "user alerady exixts",
      // (checkIfUserAlreadyExists == userName
      //   ? "username exixts"
      //   : "email aleready exixts"),
    });
  }
  const hash = crypto.createHash("md5").update(password).digest("hex");
  const user = await userModel.create({
    username: username,
    email: email,
    bio,
    password: hash,
    profile_pic,
  });

  const jwt_token = jwt.sign({ id: user._id }, process.env.JWT_SECRETE, {
    expiresIn: "1d",
  });

  res.cookie("jwt", jwt_token);
  console.log(req.body);
  res.status(201).json({
    message: "inserted successfully",
    data: {
      username: username,
      email: email,
      bio: bio,
      profile: profile_pic,
    },
  });
}
module.exports = {
  RegisterController,
};
