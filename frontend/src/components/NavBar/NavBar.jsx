import React from "react";
import LogoutButton from "../LogoutButton";

const NavBar = () => {
	return (
		<nav className="nav">
			<h3>Nav</h3>
			<a href="/">Home</a>
			<a href="/signup">Sign Up</a>
			<a href="/login">Log In</a>
			<LogoutButton />
		</nav>
	);
};

export default NavBar;
