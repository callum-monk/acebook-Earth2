import { render, screen } from "@testing-library/react";
import NavBar from "../../src/components/NavBar/NavBar";
import { BrowserRouter, useNavigate } from "react-router";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";



vi.mock(import("react-router"), async (importOriginal) => {
    const actual = await importOriginal()
    const setIsLoggedInMock = vi.fn();
    const navigateMock = vi.fn();
    const useNavigateMock = () => navigateMock;
    return {
        ...actual,
        useNavigate: useNavigateMock, 
        useOutletContext: () => ({setIsLoggedIn: setIsLoggedInMock})
   };
});


describe("NavBar", () => {
    test("NavBar renders when logged out", () => {
        render (
            <BrowserRouter>
                <NavBar isLoggedIn={false}/>
            </BrowserRouter>
        );
        expect(screen.getByRole("navigation")).toBeTruthy();
    });
    
    test("NavBar renders correct links when logged out", () => {
        render (
            <BrowserRouter>
                <NavBar isLoggedIn={false}/>
            </BrowserRouter>
        );
        expect(screen.getByRole("link", {name: "Sign Up"})).toBeTruthy();
        expect(screen.getByRole("link", {name: "Log In"})).toBeTruthy();
    });

    test("NavBar renders links that lead to correct pages when logged out", () => {
        render (
            <BrowserRouter>
                <NavBar isLoggedIn={false}/>
            </BrowserRouter>
        );
        const loginLink = screen.getByText("Log In");
        expect(loginLink.getAttribute("href")).toEqual("/login");
        const signupLink = screen.getByText("Sign Up");
        expect(signupLink.getAttribute("href")).toEqual("/signup");
    });

    test("NavBar renders when logged in", () => {
        render (
            <BrowserRouter>
                <NavBar isLoggedIn={true}/>
            </BrowserRouter>
        );
        expect(screen.getByRole("navigation")).toBeTruthy();
    });

    test("NavBar renders correct links when logged in", () => {
        render (
            <BrowserRouter>
                <NavBar isLoggedIn={true}/>
            </BrowserRouter>
        );
        expect(screen.getByRole("link", {name: "Feed"})).toBeTruthy();
        expect(screen.getByRole("button", {name: "Log out"})).toBeTruthy();
    });

    test("NavBar renders links that lead to correct pages when logged in", () => {
        render (
            <BrowserRouter>
                <NavBar isLoggedIn={true}/>
            </BrowserRouter>
        );
        const feedLink = screen.getByText("Feed");
        expect(feedLink.getAttribute("href")).toEqual("/posts");
    });
});

describe("Log out button", () => {
    test("Log out button navigates us to homepage", async () => {
        const setIsLoggedInMock = vi.fn();

        render (
            <BrowserRouter>
                <NavBar isLoggedIn={true} setIsLoggedIn={setIsLoggedInMock}/>
            </BrowserRouter>
        );
        const navigateMock = useNavigate();
        const user = userEvent.setup();
        const logoutButton = screen.getByRole("button", {name: "Log out"});
        await user.click(logoutButton);
        expect(setIsLoggedInMock).toHaveBeenCalledWith(false);
        expect(navigateMock).toHaveBeenCalledWith("/");
    });
});
