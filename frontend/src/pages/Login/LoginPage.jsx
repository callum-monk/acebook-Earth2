import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router";

import { login } from "../../services/authentication";
import { saveToken } from "../../services/token";
import "../../styles/auth-form.css";

export function LoginPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const navigate = useNavigate();
	const { setIsLoggedIn } = useOutletContext();
	const [errorMessage, setErrorMessage] = useState("");

	async function handleSubmit(event) {
		event.preventDefault();
		try {
			const token = await login(email, password);
			saveToken(token);
			setIsLoggedIn(true);
			navigate("/posts");
		} catch (err) {
			console.error(err);
			setErrorMessage(err.message);
			navigate("/login");
		}
	}

	function handleEmailChange(event) {
		setEmail(event.target.value);
	}

	function handlePasswordChange(event) {
		setPassword(event.target.value);
	}

	return (
		<div className="login-page auth-panel">
			<h2>Login</h2>
			<form onSubmit={handleSubmit}>
				<label htmlFor="email">Email:</label>
				<input
					id="email"
					type="text"
					value={email}
					onChange={handleEmailChange}
				/>
				<label htmlFor="password">Password:</label>
				<input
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
