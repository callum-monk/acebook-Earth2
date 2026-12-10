import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import Post from "../../src/components/Post";

vi.mock("react-router", () => {
  const navigateMock = vi.fn();
  const useNavigateMock = () => navigateMock;
  return {
    useNavigate: useNavigateMock,
    Link: ({ to, children }) => <a href={to}>{children}</a>,
  };
});

describe("Post", () => {
  test("displays the message as an article", () => {
    const testPost = {
      _id: "123",
      message: "test message",
      likes: [],
      createdAt: "7 Dec 2026, 13:38",
      user: { username: "testUser", _id: "testUser" },
    };
    render(<Post post={testPost} />);

    const article = screen.getByRole("article");
    expect(article.textContent).toBe(
      "testUsertest message7 Dec 2026, 13:38Likes: 0👍 Like",
    );
  });

  test("displays the username", () => {
    const testPost = {
      _id: "123",
      message: "test message",
      likes: [],
      createdAt: "7 Dec 2026, 13:38",
      user: { username: "testUser", _id: "6b16b37ad20bc401a0a0b8dd" },
    };
    render(<Post post={testPost} />);

    expect(screen.getByText("testUser")).toBeInTheDocument();
  });
});
