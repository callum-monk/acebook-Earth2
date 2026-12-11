const User = require("../models/user");
const avatarPresets = require("../lib/avatarPresets");

async function create(req, res) {
	const username = req.body.username;
	const email = req.body.email;
	const password = req.body.password;
	try {
		const randomIndex = Math.floor(Math.random() * avatarPresets.length);
		const avatar = avatarPresets[randomIndex];
		const user = new User({ username, email, password, avatar });
		await user.save();
		console.log("User created, id:", user._id.toString());
		res.status(201).json({ message: "OK" });
	} catch (err) {
		if (err.name === "ValidationError") {
			const errors = Object.values(err.errors).map(
				(error) => error.message,
			);
			return res.status(400).json({ errors });
		}
		if (err.code === 11000) {
			return res.status(409).json({
				errors: ["Email address already exists"],
			});
		}
	}
}

const UsersController = {
	create: create,
};

module.exports = UsersController;
