import React from "react";
import LogoutButton from "../LogoutButton";
import { Link } from "react-router";

const NavBar = (props) => {
	return (
		<nav className="nav">
			<h3>
				<Link to="/">Acebook</Link>
			</h3>
			{props.isLoggedIn ? (
				<>
					<Link to="/posts">Feed</Link>
					<LogoutButton setIsLoggedIn={props.setIsLoggedIn} />
				</>
			) : (
				<>
					<Link to="/signup">Sign Up</Link>
					<Link to="/login">Log In</Link>
				</>
			)}
		</nav>
	);
};

export default NavBar;
