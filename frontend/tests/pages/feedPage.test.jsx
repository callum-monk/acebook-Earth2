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

    const mockPosts = [{ _id: "12345", message: "Test Post 1" }];

    getPosts.mockResolvedValue({ posts: mockPosts, token: "newToken" });

    render(<FeedPage />);

    const post = await screen.findByRole("article");
    expect(post.textContent).toEqual("Test Post 1");
  });

  test("It navigates to login if no token is present", async () => {
    render(<FeedPage />);
    const navigateMock = useNavigate();
    expect(navigateMock).toHaveBeenCalledWith("/login");
  });

  test("It displays posts with the newest at the top", async ()=> {
    window.localStorage.setItem("token", "testToken");

    const mockPosts = [
      {_id: "3", message: "Newest post"},
      {_id: "2", message: "Middle post"},
      {_id: "1", message: "Oldest post"},
    ];

    getPosts.mockResolvedValue({
      posts: mockPosts,
      token: "newToken"
    });

    render(<FeedPage/>);

    const posts = await screen.findAllByRole("article");

    expect(posts.length).toEqual(3);
    expect(posts[0].textContent).toEqual("Newest post");
    expect(posts[1].textContent).toEqual("Middle post");
    expect(posts[2].textContent).toEqual("Oldest post");
  })
});
