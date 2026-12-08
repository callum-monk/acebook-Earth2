import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import Post from "../../src/components/Post";

vi.mock("react-router", () => {
  const navigateMock = vi.fn();
  const useNavigateMock = () => navigateMock;
  return { useNavigate: useNavigateMock };
});

describe("Post", () => {
  test("displays the message as an article", () => {
    const testPost = {
      _id: "123",
      message: "test message",
      updatedAt: "7 Dec 2026, 13:38",
      likes: [],
    };
    render(<Post post={testPost} />);

    const article = screen.getByRole("article");
    expect(article.textContent).toBe("test message7 Dec 2026, 13:38Likes: 0👍 Like");
  });

  test("displays the username", () => {
    const testPost = {
      _id: "123",
      message: "test message",
      updatedAt: "7 Dec 2026, 13:38",
      user: { username: "testUser", _id: "6b16b37ad20bc401a0a0b8dd" },
      likes: [],
    };
    render(<Post post={testPost} />);

    expect(screen.getByText("testUser")).toBeInTheDocument();
  });
});
