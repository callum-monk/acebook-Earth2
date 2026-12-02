const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  email: { 
    type: String, 
    required: true, 
    unique: [true, 'Email already exists'],
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address"],
    trim: true,
    lowercase: true
  },
  password: { 
    type: String, 
    required: true,
    minlength: [8, "Password must be at least 8 characters long"],
    validate: {
      validator: function (value) {
        return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value);
      },
      message: "Password needs to contain at least 1 lowercase letter, 1 uppercase letter and 1 digit"
    }
  },
});

const User = mongoose.model("User", UserSchema);

module.exports = User;
