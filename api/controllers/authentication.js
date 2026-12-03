const User = require("../models/user");
const { generateToken } = require("../lib/token");

async function createToken(req, res) {
	// Read the credentials submitted by the login form.
	const email = req.body.email;
	const password = req.body.password;

	// Find the user by email so we can check their stored password hash.
	const user = await User.findOne({ email: email });
	if (!user) {
		console.log("Auth Error: User not found");
		res.status(401).json({ errors: ["User not found"] });
		// } else if (user.password !== password) {
	} else if (!(await user.comparePassword(password))) {
		// await gets bcrypt's answer. The ! sends a failed comparison into this branch.
		console.log("Auth Error: Passwords do not match");
		res.status(401).json({ errors: ["Password incorrect"] });
	} else {
		// A matching password lets us issue a login token for this user.
		const token = generateToken(user.id);
		res.status(201).json({ token: token, message: "OK" });
	}
}

const AuthenticationController = {
	createToken: createToken,
};

module.exports = AuthenticationController;
