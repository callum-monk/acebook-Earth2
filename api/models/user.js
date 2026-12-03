const mongoose = require("mongoose");
// import bcrypt
const bcrypt = require("bcrypt");

const UserSchema = new mongoose.Schema({
	email: { type: String, required: true },
	password: { type: String, required: true },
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

// Compile the model after registering its hook and method.
const User = mongoose.model("User", UserSchema);

module.exports = User;
