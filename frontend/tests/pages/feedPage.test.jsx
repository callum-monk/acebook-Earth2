import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

import { FeedPage } from "../../src/pages/Feed/FeedPage";
import { getPosts } from "../../src/services/posts";
import { useNavigate } from "react-router";

// Mocking the getPosts service
vi.mock("../../src/services/posts", () => {
  const getPostsMock = vi.fn();
  return { getPosts: getPostsMock };
});

// Mocking React Router's useNavigate function
vi.mock("react-router", () => {
  const navigateMock = vi.fn();
  const useNavigateMock = () => navigateMock; // Create a mock function for useNavigate
  return { useNavigate: useNavigateMock };
});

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
        updatedAt: "7 Dec 2026, 13:33",
        likes: [],
      },
    ];

    getPosts.mockResolvedValue({ posts: mockPosts, token: "newToken" });

    render(<FeedPage />);

    const post = await screen.findByRole("article");
    expect(post.textContent).toEqual("Test Post 17 Dec 2026, 13:33Likes: 0👍 Like");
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
        updatedAt: "7 Dec 2026, 13:38",
        likes: [],
      },
      {
        _id: "2",
        message: "Middle post",
        updatedAt: "7 Dec 2026, 13:35",
        likes: [],
      },
      {
        _id: "1",
        message: "Oldest post",
        updatedAt: "7 Dec 2026, 13:30",
        likes: [],
      },
    ];

    getPosts.mockResolvedValue({
      posts: mockPosts,
      token: "newToken",
    });

    render(<FeedPage />);

    const posts = await screen.findAllByRole("article");

    expect(posts.length).toEqual(3);
    expect(posts[0].textContent).toEqual("Newest post7 Dec 2026, 13:38Likes: 0👍 Like");
    expect(posts[1].textContent).toEqual("Middle post7 Dec 2026, 13:35Likes: 0👍 Like");
    expect(posts[2].textContent).toEqual("Oldest post7 Dec 2026, 13:30Likes: 0👍 Like");
  });
});
