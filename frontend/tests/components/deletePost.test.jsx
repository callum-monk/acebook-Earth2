import { render, screen, waitFor, within } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { vi } from "vitest";
import Post from "../../src/components/Post";
import { FeedPage } from "../../src/pages/Feed/FeedPage";
import { deletePost, getPosts } from "../../src/services/posts";

// Give the tests control over the replies from the posts service
vi.mock("../../src/services/posts", () => ({
	getPosts: vi.fn(),
	deletePost: vi.fn(),
	createPost: vi.fn(),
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

const authorId = "current-user";

const post = {
	_id: "123",
	message: "A post for testing deletion",
	createdAt: "2026-12-08T12:00:00Z",
	likes: [],
	user: { _id: authorId, username: "test-author" },
};

beforeEach(() => {
	vi.resetAllMocks();
	localStorage.setItem("token", "test-token");

	// Give the test browser a simple way to open and close a dialog
	HTMLDialogElement.prototype.showModal = function () {
		this.setAttribute("open", "");
	};

	HTMLDialogElement.prototype.close = function () {
		this.removeAttribute("open");
	};
});

afterEach(() => {
	localStorage.removeItem("token");
	delete HTMLDialogElement.prototype.showModal;
	delete HTMLDialogElement.prototype.close;
});

test("only the author sees the Delete Post button", () => {
	const { rerender } = render(
		<MemoryRouter>
			<Post post={post} userId={authorId} />
		</MemoryRouter>,
	);

	expect(
		screen.getByRole("button", { name: "Delete Post" }),
	).toBeInTheDocument();

	// Show the same post while viewing it as someone else
	rerender(
		<MemoryRouter>
			<Post post={post} userId="other-user" />
		</MemoryRouter>,
	);

	expect(
		screen.queryByRole("button", { name: "Delete Post" }),
	).not.toBeInTheDocument();
});

test("Cancel closes the dialog and keeps the post", async () => {
	const user = userEvent.setup();
	render(
		<MemoryRouter>
			<Post post={post} userId={authorId} />
		</MemoryRouter>,
	);

	await user.click(screen.getByRole("button", { name: "Delete Post" }));

	const dialog = screen.getByRole("dialog", {
		name: "Confirm post deletion",
	});
	await user.click(within(dialog).getByRole("button", { name: "Cancel" }));

	expect(dialog).not.toHaveAttribute("open");
	expect(screen.getByText(post.message)).toBeInTheDocument();
	expect(deletePost).not.toHaveBeenCalled();
});

test("confirming deletion removes the post from the feed", async () => {
	// The first reply has the post and the reply after deletion has no posts
	getPosts.mockResolvedValueOnce({
		posts: [post],
		userId: authorId,
		token: "test-token",
	});

	getPosts.mockResolvedValueOnce({
		posts: [],
		userId: authorId,
		token: "test-token",
	});

	deletePost.mockResolvedValue({ token: "test-token" });

	const user = userEvent.setup();
	render(
		<MemoryRouter>
			<FeedPage />
		</MemoryRouter>,
	);

	const deleteButton = await screen.findByRole("button", {
		name: "Delete Post",
	});
	await user.click(deleteButton);

	// Look inside the dialog because both buttons say Delete Post
	const dialog = screen.getByRole("dialog", {
		name: "Confirm post deletion",
	});
	const confirmButton = within(dialog).getByRole("button", {
		name: "Delete Post",
	});
	await user.click(confirmButton);

	expect(deletePost).toHaveBeenCalledWith("123", "test-token");

	await waitFor(() => {
		expect(screen.queryByText(post.message)).not.toBeInTheDocument();
	});
});
