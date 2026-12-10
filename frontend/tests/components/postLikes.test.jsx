import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { vi } from "vitest";
import { FeedPage } from "../../src/pages/Feed/FeedPage";
import { getPosts, likePost, unlikePost } from "../../src/services/posts";

// Replace the post service functions so we can test the feed without running the real API
vi.mock("../../src/services/posts", () => ({
  getPosts: vi.fn(),
  likePost: vi.fn(),
  unlikePost: vi.fn(),
}));

// Give each post an empty comments list without calling the real API
vi.mock("../../src/services/comments", () => ({
	getComments: async () => ({ comment: [], token: "test-token" }),
	createComment: vi.fn(),
}));

// Keep the socket from connecting and triggering extra feed requests
vi.mock("../../src/services/socket", () => ({
	socket: {
		on: vi.fn(),
		off: vi.fn(),
		connect: vi.fn(),
		disconnect: vi.fn(),
	},
}));

const userId = "current-user";
const post = {
  _id: "123",
  message: "A post for testing likes",
  updatedAt: "2026-12-07T13:38:00Z",
  likes: [],
  user: { username: "testUser", _id: "6b16b37ad20bc401a0a0b8dd" },
};

beforeEach(() => {
  vi.resetAllMocks();
  localStorage.setItem("token", "test-token");
});

afterEach(() => {
  localStorage.removeItem("token");
});

test("clicking Like and Unlike changes the button and count", async () => {
  const likedPost = { ...post, likes: [userId] };

  // Each mockResolvedValueOnce sets the reply for one call to getPosts
  // The replies are used in order: opening the feed, after Like, then after Unlike
  getPosts.mockResolvedValueOnce({
    posts: [post],
    userId,
    token: "test-token",
  });
  getPosts.mockResolvedValueOnce({
    posts: [likedPost],
    userId,
    token: "test-token",
  });
  getPosts.mockResolvedValueOnce({
    posts: [post],
    userId,
    token: "test-token",
  });
  // Pretend both clicks succeeded so the button asks the feed to fetch the posts again
  // The next getPosts reply provides the updated likes array for the label and count
  likePost.mockResolvedValue({ token: "test-token" });
  unlikePost.mockResolvedValue({ token: "test-token" });

  const user = userEvent.setup();
  render(
    <MemoryRouter>
      <FeedPage />
    </MemoryRouter>,
  );

  const likeButton = await screen.findByRole("button", { name: /👍 Like/ });
  await user.click(likeButton);

  const unlikeButton = await screen.findByRole("button", {
    name: /👎 Unlike/,
  });
  expect(screen.getByText("Likes: 1")).toBeInTheDocument();

  await user.click(unlikeButton);

  expect(
    await screen.findByRole("button", { name: /👍 Like/ }),
  ).toBeInTheDocument();
  expect(screen.getByText("Likes: 0")).toBeInTheDocument();
});

test("shows Like when the only like belongs to someone else", async () => {
  const likedPost = { ...post, likes: ["other-user"] };
  getPosts.mockResolvedValue({
    posts: [likedPost],
    userId,
    token: "test-token",
  });

  render(
    <MemoryRouter>
      <FeedPage />
    </MemoryRouter>,
  );

  expect(
    await screen.findByRole("button", { name: /👍 Like/ }),
  ).toBeInTheDocument();
  expect(screen.getByText("Likes: 1")).toBeInTheDocument();
});
