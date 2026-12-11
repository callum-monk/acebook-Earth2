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

async function updateAvatar(req, res, next) {
	const avatar = req.body?.avatar;

	if (!avatarPresets.includes(avatar)) {
    return res.status(400).json({ message: "Invalid avatar choice" });
	}

	try {
    const user = await User.findByIdAndUpdate(
    	req.user_id,
    	{ $set: { avatar } },
    	{ returnDocument: "after", runValidators: true },
    ).select("avatar");

    if (!user) {
    	return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ avatar: user.avatar });
	} catch (error) {
    return next(error);
	}
}

const UsersController = {
	create: create,
	updateAvatar: updateAvatar,
};

module.exports = UsersController;
