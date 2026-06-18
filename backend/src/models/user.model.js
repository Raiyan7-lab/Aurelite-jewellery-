const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "enter username"],
      unique: true,
    },
    email: {
      type: String,
      required: [true, "enter your email"],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "enter password"],
    },
    bio: String,
    profile_pic: {
      type: String,
      default:
        "https://ik.imagekit.io/0eiec88vi/instaClone%20project%20profile%20pic.webp?updatedAt=1779449227976",
    },
  },
  { timestamps: true },
);

const userModel = mongoose.model("user_info", userSchema);

module.exports = userModel;
