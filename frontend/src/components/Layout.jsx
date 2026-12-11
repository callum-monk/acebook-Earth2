import { Outlet, useNavigate } from "react-router";
import NavBar from "./NavBar/NavBar";
import { useEffect, useState } from "react";
import { getTokenUserId, isTokenValid, msUntilExpiry } from "../services/token";

function Layout() {
	const navigate = useNavigate();
	const [isLoggedIn, setIsLoggedIn] = useState(() =>
		isTokenValid(localStorage.getItem("token"))
		// Boolean(localStorage.getItem("token")),
	);

	useEffect(() => {
		let timerId;

		const handleAuthExpired = () => {
			setIsLoggedIn(false);
			navigate("/login");
		}

		// sets a timer for when the token will expire and removes it after expiry
		function startExpiryTimer() {
			clearTimeout(timerId); // clears timer if a previous one exists
			const token = localStorage.getItem("token");
			if (!isTokenValid(token)) return;

			timerId = setTimeout(() => {
				localStorage.removeItem("token");
				handleAuthExpired();
			}, msUntilExpiry(token));
		}

		startExpiryTimer();

		// listens for the Events dispatched in src/services/token.js (ln 20 and 28)
		window.addEventListener("auth-expired", handleAuthExpired);
		window.addEventListener("token-saved", startExpiryTimer);

		return () => {
			clearTimeout(timerId);
			window.removeEventListener("auth-expired", handleAuthExpired);
			window.removeEventListener("token-saved", startExpiryTimer);
		};
	}, [navigate]);

	return (
		<>
			<NavBar
				isLoggedIn={isLoggedIn}
				setIsLoggedIn={setIsLoggedIn}
				userId={getTokenUserId(localStorage.getItem("token"))}
			/>
			<main>
				<Outlet context={{ setIsLoggedIn }} />
			</main>
		</>
	);
}

export default Layout;
