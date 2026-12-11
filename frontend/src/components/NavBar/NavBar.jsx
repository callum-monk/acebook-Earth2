import LogoutButton from "../LogoutButton";
import { Link, NavLink } from "react-router";
import "../../styles/navbar.css";

const NavBar = (props) => {
	return (
		<nav className="nav">
			<h3>
				<Link to="/">EarthBook</Link>
			</h3>
			{props.isLoggedIn ? (
				<>
					<NavLink to="/posts">Feed</NavLink>
					{props.userId && (
						<NavLink to={`/users/${encodeURIComponent(props.userId)}`}>Profile</NavLink>
					)}
					<LogoutButton setIsLoggedIn={props.setIsLoggedIn} />
				</>
			) : (
				<>
					<NavLink to="/signup">Sign Up</NavLink>
					<NavLink to="/login">Log In</NavLink>
				</>
			)}
		</nav>
	);
};

export default NavBar;
