import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

import { useNavigate, useOutletContext } from "react-router";
import { login } from "../../src/services/authentication";

import { LoginPage } from "../../src/pages/Login/LoginPage";
import "@testing-library/jest-dom/vitest";

// Mocking React Router's useNavigate function
vi.mock("react-router", () => {
  const navigateMock = vi.fn();
  const setIsLoggedInMock = vi.fn();
  const useNavigateMock = () => navigateMock; // Create a mock function for useNavigate
  return { 
    useNavigate: useNavigateMock,
    useOutletContext: () => ({setIsLoggedIn: setIsLoggedInMock})
   };
});

// Mocking the login service
vi.mock("../../src/services/authentication", () => {
	const loginMock = vi.fn();
	return { login: loginMock };
});

// Reusable function for filling out login form
async function completeLoginForm() {
	const user = userEvent.setup();

	const emailInputEl = screen.getByLabelText("Email:");
	const passwordInputEl = screen.getByLabelText("Password:");
	const submitButtonEl = screen.getByRole("submit-button");

	await user.type(emailInputEl, "test@email.com");
	await user.type(passwordInputEl, "1234");
	await user.click(submitButtonEl);
}

describe("Login Page", () => {
	beforeEach(() => {
		vi.resetAllMocks();
	});

	test("allows a user to login", async () => {
		render(<LoginPage />);

		await completeLoginForm();

		expect(login).toHaveBeenCalledWith("test@email.com", "1234");
	});

	test("navigates to /posts on successful login", async () => {
		render(<LoginPage />);

		login.mockResolvedValue("secrettoken123");
		const navigateMock = useNavigate();

		await completeLoginForm();

		expect(navigateMock).toHaveBeenCalledWith("/posts");
	});

	test("navigates to /login on unsuccessful login", async () => {
		render(<LoginPage />);

		login.mockRejectedValue(new Error("Error logging in"));
		const navigateMock = useNavigate();

		await completeLoginForm();

		expect(navigateMock).toHaveBeenCalledWith("/login");
	});
	test("error msg displayed when incorrect pw entered", async () => {
		render(<LoginPage />);

		login.mockRejectedValue(
			new Error("Password incorrect")
		);
		await completeLoginForm();

		expect(screen.getByText("Password incorrect")).toBeInTheDocument();
	});
	test("error msg displayed when incorrect email entered", async () => {
		render(<LoginPage />);

		login.mockRejectedValue(
			new Error("User not found")
		);
		await completeLoginForm();

		expect(screen.getByText("User not found")).toBeInTheDocument();
	});
});
