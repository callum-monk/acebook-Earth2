import { Outlet } from "react-router";
import NavBar from "./NavBar/NavBar";
import { useState } from "react";

function Layout() {
	const [isLoggedIn, setIsLoggedIn] = useState(() =>
		Boolean(localStorage.getItem("token")),
	);

	return (
		<>
			<NavBar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
			<main>
				<Outlet context={{ setIsLoggedIn }} />
			</main>
		</>
	);
}

export default Layout;
