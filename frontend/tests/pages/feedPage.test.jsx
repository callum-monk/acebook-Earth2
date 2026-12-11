import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { vi } from "vitest";

import { FeedPage } from "../../src/pages/Feed/FeedPage";
import { getPosts } from "../../src/services/posts";
import { useNavigate } from "react-router";

// Mocking the getPosts service
vi.mock("../../src/services/posts", () => {
  const getPostsMock = vi.fn();
  return { getPosts: getPostsMock };
});

// Mocking React Router's useNavigate & Link function
vi.mock("react-router", () => {
  const navigateMock = vi.fn();
  const useNavigateMock = () => navigateMock; // Create a mock function for useNavigate
  return {
    useNavigate: useNavigateMock,
    Link: ({ to, children }) => <a href={to}>{children}</a>,
  };
});

vi.mock("../../src/services/socket", () => ({
  socket: { on: vi.fn(), off: vi.fn(), connect: vi.fn(), disconnect: vi.fn() },
}));

vi.mock("../../src/services/comments", () => ({
  getComments: async () => ({ comment: [], token: "newToken" }),
  createComment: vi.fn(),
}));

describe("Feed Page", () => {
  beforeEach(() => {
    window.localStorage.removeItem("token");
  });

  test("It displays posts from the backend", async () => {
    window.localStorage.setItem("token", "testToken");

    const mockPosts = [
      {
        _id: "12345",
        message: "Test Post 1",
        likes: [],
        createdAt: "7 Dec 2026, 13:33",
        user: { username: "testUser", _id: "6b16b37ad20bc401a0a0b8dd" },
      },
    ];

    getPosts.mockResolvedValue({ posts: mockPosts, token: "newToken" });

    render(<FeedPage />);

    const post = await screen.findByRole("article");
    expect(within(post).getByText("Test Post 1")).toBeInTheDocument();
  });

  test("It navigates to login if no token is present", async () => {
    render(<FeedPage />);
    const navigateMock = useNavigate();
    expect(navigateMock).toHaveBeenCalledWith("/login");
  });

  test("It displays posts with the newest at the top", async () => {
    window.localStorage.setItem("token", "testToken");

    const mockPosts = [
      {
        _id: "3",
        message: "Newest post",
        likes: [],
        createdAt: "7 Dec 2026, 13:38",
        user: { username: "testUser", _id: "6b16b37ad20bc401a0a0b8dd" },
      },
      {
        _id: "2",
        message: "Middle post",
        likes: [],
        createdAt: "7 Dec 2026, 13:35",
        user: { username: "testUser", _id: "6b16b37ad20bc401a0a0b8dd" },
      },
      {
        _id: "1",
        message: "Oldest post",
        likes: [],
        createdAt: "7 Dec 2026, 13:30",
        user: { username: "testUser", _id: "6b16b37ad20bc401a0a0b8dd" },
      },
    ];

    getPosts.mockResolvedValue({
      posts: mockPosts,
      token: "newToken",
    });

    render(<FeedPage />);

    const posts = await screen.findAllByRole("article");

    expect(posts.length).toEqual(3);
    expect(within(posts[0]).getByText("Newest post")).toBeInTheDocument();
    expect(within(posts[1]).getByText("Middle post")).toBeInTheDocument();
    expect(within(posts[2]).getByText("Oldest post")).toBeInTheDocument();
  });
});
