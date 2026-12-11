const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const avatarPresets = require("../lib/avatarPresets");

const UserSchema = new mongoose.Schema({
	username: {
		type: String,
		required: true,
		unique: true,
		trim: true
	},
	email: {
		type: String,
		required: true,
		unique: true,
		match: [
			/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
			"Please enter a valid email address",
		],
		trim: true,
		lowercase: true,
	},
	password: {
		type: String,
		required: true,
		minlength: [8, "Password must be at least 8 characters long"],
		validate: {
			validator: function (value) {
				return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value);
			},
			message:
				"Password needs to contain at least 1 lowercase letter, 1 uppercase letter and 1 digit",
		},
	},
	avatar: {
		type: String,
		enum: ["default", ...avatarPresets],
		default: "default",
	},
});

// Mongoose runs this hook after validation and before writing the user to MongoDB.
UserSchema.pre("save", async function () {
	// Here, "this" is the user being saved. Skip hashing when the password is unchanged.
	if (!this.isModified("password")) return;

	// bcrypt generates a salt and hashes the password with a cost factor of 10.
	// Replace the entered password on the user document with the resulting hash.
	this.password = await bcrypt.hash(this.password, 10);
});

// Give each user document a method for checking a password entered during login.
UserSchema.methods.comparePassword = function (enteredPassword) {
	// "this.password" is the stored hash. The promise resolves to true or false.
	return bcrypt.compare(enteredPassword, this.password);
};
const User = mongoose.model("User", UserSchema);

module.exports = User;
