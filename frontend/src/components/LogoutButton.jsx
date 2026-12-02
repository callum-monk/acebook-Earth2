import { useNavigate } from "react-router";

function LogoutButton(props) {
	const navigate = useNavigate();

	function logOut() {
		localStorage.removeItem("token");
		props.setIsLoggedIn(false);
		navigate("/");
	}

	return <button onClick={logOut}>Log out</button>;
}

export default LogoutButton;
