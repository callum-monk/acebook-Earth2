const User = require("../models/user");

async function create(req, res) {
	const email = req.body.email;
	const password = req.body.password;
	try {
		const user = new User({ email, password });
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
			const errors = Object.values(err.errors.message);
			console.log(errors);
			return res.status(409).json("Email address already exists");
		}
	}
}

const UsersController = {
	create: create,
};

module.exports = UsersController;
