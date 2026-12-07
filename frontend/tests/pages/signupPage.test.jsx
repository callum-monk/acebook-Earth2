import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import userEvent from "@testing-library/user-event";
import { beforeEach, vi } from "vitest";

import { useNavigate } from "react-router";
import { signup } from "../../src/services/authentication";

import { SignupPage } from "../../src/pages/Signup/SignupPage";

// Mocking React Router's useNavigate function
vi.mock("react-router", () => {
	const navigateMock = vi.fn();
	const useNavigateMock = () => navigateMock; // Create a mock function for useNavigate
	return { useNavigate: useNavigateMock };
});

// Mocking the signup service

//CHAR COMMENT: Mocking means the fake signup func is not
// contacting the backend or running Mongoose validation.
// Hence why pw 1234 works
// Suggest doing all BE validation testing in the BE rather than here

vi.mock("../../src/services/authentication", () => {
	const signupMock = vi.fn();
	return { signup: signupMock };
});

// Reusable function for filling out signup form
async function completeSignupForm() {
	const user = userEvent.setup();

	const usernameInputEl = screen.getByLabelText("Username:");
	const emailInputEl = screen.getByLabelText("Email:");
	const passwordInputEl = screen.getByLabelText("Password:");
	const submitButtonEl = screen.getByRole("submit-button");

	await user.type(usernameInputEl, "blueRabbit");
	await user.type(emailInputEl, "test@email.com");
	await user.type(passwordInputEl, "Password1234"); // CHAR COMMENT: Changed this so it's clear we're trying to do a successful login, even if it's not being sent to BE
	await user.click(submitButtonEl);
}

// CHAR COMMENT: Creating functions for invalid pw and email sign ups
async function completeInvalidPwSignupForm() {
	const user = userEvent.setup();
	
	const usernameInputEl = screen.getByLabelText("Username:");
	const emailInputEl = screen.getByLabelText("Email:");
	const passwordInputEl = screen.getByLabelText("Password:");
	const submitButtonEl = screen.getByRole("submit-button");

	await user.type(usernameInputEl, "blueRabbit");
	await user.type(emailInputEl, "test@email.com");
	await user.type(passwordInputEl, "1234");
	await user.click(submitButtonEl);
}

// CHAR COMMENT: Creating functions for invalid pw and email sign ups
async function completeInvalidEmailSignupForm() {
	const user = userEvent.setup();

	const usernameInputEl = screen.getByLabelText("Username:");
	const emailInputEl = screen.getByLabelText("Email:");
	const passwordInputEl = screen.getByLabelText("Password:");
	const submitButtonEl = screen.getByRole("submit-button");

	await user.type(usernameInputEl, "blueRabbit");
	await user.type(emailInputEl, "testemail.com");
	await user.type(passwordInputEl, "Password1234");
	await user.click(submitButtonEl);
}

describe("Signup Page", () => {
	beforeEach(() => {
		vi.resetAllMocks();
	});

	test("allows a user to signup", async () => {
		render(<SignupPage />);

		await completeSignupForm();

		expect(signup).toHaveBeenCalledWith("blueRabbit", "test@email.com", "Password1234");
	});

	test("navigates to /login on successful signup", async () => {
		render(<SignupPage />);

		const navigateMock = useNavigate();

		await completeSignupForm();

		expect(navigateMock).toHaveBeenCalledWith("/login");
	});

	test("navigates to /signup on unsuccessful signup", async () => {
		render(<SignupPage />);

		signup.mockRejectedValue(new Error("Error signing up"));
		const navigateMock = useNavigate();

		await completeSignupForm();

		expect(navigateMock).toHaveBeenCalledWith("/signup");
	});
});

//CHAR COMMENT: Tests for when signup fails
describe("Signup Page fails", () => {
	beforeEach(() => {
		vi.resetAllMocks();
	});
	test("navigates to /signup on unsuccessful signup", async () => {
		render(<SignupPage />);

		signup.mockRejectedValue(new Error("Error signing up"));

		const navigateMock = useNavigate();

		await completeInvalidPwSignupForm();

		expect(navigateMock).toHaveBeenCalledWith("/signup");
	});
	test("displays an error msg for an invalid password", async () => {
		render(<SignupPage />);

		signup.mockRejectedValue(
			new Error("Password must be at least 8 characters long"),
		);

		await completeInvalidPwSignupForm();

		expect(
			screen.getByText("Password must be at least 8 characters long"),
		).toBeInTheDocument();
	});
	test("displays an error msg for an invalid email", async () => {
		render(<SignupPage />);

		signup.mockRejectedValue(
			new Error("Please enter a valid email address"),
		);

		await completeInvalidEmailSignupForm();

		expect(
			screen.getByText("Please enter a valid email address"),
		).toBeInTheDocument();
	});
	test("displays an error msg for duplicate", async () => {
		render(<SignupPage />);

		signup.mockRejectedValue(new Error("Email address already exists"));

		await completeSignupForm();
		await completeSignupForm();

		expect(
			screen.getByText("Email address already exists"),
		).toBeInTheDocument();
	});
});
