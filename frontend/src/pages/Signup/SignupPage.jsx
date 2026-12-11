import { useState } from "react";
import { useNavigate } from "react-router";

import { signup } from "../../services/authentication";
import "../../styles/auth-form.css";

export function SignupPage() {
	const [username, setUsername] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [errorMessage, setErrorMessage] = useState("");
	const navigate = useNavigate();

	async function handleSubmit(event) {
		event.preventDefault();
		setErrorMessage("");
		try {
			await signup(username, email, password);
			navigate("/login");
		} catch (err) {
			console.error(err);
			setErrorMessage(err.message);
			navigate("/signup");
		}
	}

	function handleUsernameChange(event) {
		setUsername(event.target.value);
	}

	function handleEmailChange(event) {
		setEmail(event.target.value);
	}

	function handlePasswordChange(event) {
		setPassword(event.target.value);
	}

	return (
		<div className="sign-up-page auth-panel">
			<h2>Signup</h2>
			<form onSubmit={handleSubmit}>
				<label htmlFor="username">Username:</label>
				<input
					id="username"
					type="text"
					value={username}
					onChange={handleUsernameChange}
				/>
				<label htmlFor="email">Email:</label>
				<input
					id="email"
					type="text"
					value={email}
					onChange={handleEmailChange}
				/>
				<label htmlFor="password">Password:</label>
				<input
					placeholder="Password"
					id="password"
					type="password"
					value={password}
					onChange={handlePasswordChange}
				/>
				<input
					role="submit-button"
					id="submit"
					type="submit"
					value="Submit"
				/>
				{errorMessage && <p className="errorMessage">{errorMessage}</p>}
			</form>
		</div>
	);
}
