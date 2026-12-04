// docs: https://vite.dev/guide/env-and-mode.html
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export async function login(email, password) {
	const payload = {
		email: email,
		password: password,
	};

	const requestOptions = {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(payload),
	};

	const response = await fetch(`${BACKEND_URL}/tokens`, requestOptions);
	const data = await response.json()

	// docs: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/201
	if (response.status === 201) {
		// let data = await response.json();
		return data.token;
	} else {
		console.log(data.errors);
		throw new Error(data.errors.join(", "));
	}
}

export async function signup(username, email, password) {
	const payload = {
		username: username,
		email: email,
		password: password,
	};

	const requestOptions = {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(payload),
	};

	let response = await fetch(`${BACKEND_URL}/users`, requestOptions);

	// docs: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/201
	if (response.status === 201) {
		return;
	} else {
		const data = await response.json();
		console.log(data.errors);
		throw new Error(data.errors.join(", "));
	}
}
