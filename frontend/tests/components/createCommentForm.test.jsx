import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, vi } from "vitest";
import { CreateCommentForm } from "../../src/components/CreateCommentForm";
import { getComments, createComment } from "../../src/services/comments";
import { FeedPage } from "../../src/pages/Feed/FeedPage";
import { getPosts } from "../../src/services/posts";

vi.mock("../../src/services/comments", () => {
  return {
    getComments: vi.fn(),
    createComment: vi.fn(),
  };
});

vi.mock("../../src/services/posts", () => {
  return {
    getPosts: vi.fn(),
  };
});

vi.mock("react-router", () => {
  const navigateMock = vi.fn();
  const useNavigateMock = () => navigateMock;
  return {
    useNavigate: useNavigateMock,
    Link: ({ to, children }) => <a href={to}>{children}</a>,
  };
});

describe("Create comment form", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    localStorage.clear();
  });

  test("It displays the comment form", () => {
    render(<CreateCommentForm token="testToken" post_id="testID" />);

    const messageInput = screen.getByLabelText("Post a comment");
    const postButton = screen.getByRole("button", { name: "Post Comment" });

    expect(messageInput).toBeTruthy();
    expect(postButton).toBeTruthy();
  });

  test("It allows a user to type a message", async () => {
    render(<CreateCommentForm token="testToken" post_id="testID" />);

    const user = userEvent.setup();
    const messageInput = screen.getByLabelText("Post a comment");

    await user.type(messageInput, "Good post");

    expect(messageInput.value).toEqual("Good post");
  });

  test("It prevents a user from submitting an empty comment", async () => {
    render(<CreateCommentForm token="testToken" />);

    const user = userEvent.setup();
    const postButton = screen.getByRole("button", { name: "Post Comment" });

    await user.click(postButton);

    expect(screen.getByText("Please enter a comment!")).toBeTruthy();
    expect(createComment).not.toHaveBeenCalled();
  });

  test("It prevents a user from submitting a whitespace-only comment", async () => {
    render(<CreateCommentForm token="testToken" />);

    const user = userEvent.setup();
    const messageInput = screen.getByLabelText("Post a comment");
    const postButton = screen.getByRole("button", { name: "Post Comment" });

    await user.type(messageInput, "   ");
    await user.click(postButton);

    expect(screen.getByText("Please enter a comment!")).toBeTruthy();
    expect(createComment).not.toHaveBeenCalled();
  });

  test("It allows a user to submit a valid comment", async () => {
    createComment.mockResolvedValue({ token: "newToken" });

    render(<CreateCommentForm token="testToken" post_id="testID" />);

    const user = userEvent.setup();
    const messageInput = screen.getByLabelText("Post a comment");
    const postButton = screen.getByRole("button", { name: "Post Comment" });

    await user.type(messageInput, "Good post");
    await user.click(postButton);

    expect(createComment).toHaveBeenCalledWith(
      "testID",
      "Good post",
      "testToken",
    );
  });

  test("It displays an error if creating a comment fails", async () => {
    createComment.mockRejectedValue(new Error("Unable to create comment"));

    render(<CreateCommentForm token="testToken" />);

    const user = userEvent.setup();
    const messageInput = screen.getByLabelText("Post a comment");
    const postButton = screen.getByRole("button", { name: "Post Comment" });

    await user.type(messageInput, "Good post");
    await user.click(postButton);

    expect(await screen.findByText("Unable to create comment")).toBeTruthy();
  });

  test("It clears the message after a successful comment", async () => {
    createComment.mockResolvedValue({ token: "newToken" });

    render(<CreateCommentForm token="testToken" />);

    const user = userEvent.setup();
    const messageInput = screen.getByLabelText("Post a comment");
    const postButton = screen.getByRole("button", { name: "Post Comment" });

    await user.type(messageInput, "Good post");
    await user.click(postButton);

    await waitFor(() => {
      expect(messageInput.value).toEqual("");
    });
  });

  test("It notifies the feedpage after a successful submission", async () => {
    createComment.mockResolvedValue({ token: "newToken" });

    const onCommentCreated = vi.fn();

    render(
      <CreateCommentForm
        token="testToken"
        onCommentCreated={onCommentCreated}
      />,
    );

    const user = userEvent.setup();
    const messageInput = screen.getByLabelText("Post a comment");
    const postButton = screen.getByRole("button", { name: "Post Comment" });

    await user.type(messageInput, "Good post");
    await user.click(postButton);

    await waitFor(() => {
      expect(onCommentCreated).toHaveBeenCalledTimes(1);
    });
  });

  test("It displays the create comment form on the feed", async () => {
    localStorage.setItem("token", "testToken");

    getPosts.mockResolvedValue({
      posts: [
        {
          _id: "12345",
          message: "Hello everyone!",
          likes: [],
          user: { username: "testUser", _id: "6b16b37ad20bc401a0a0b8dd" },
        },
      ],
      token: "newToken",
    });

    getComments.mockResolvedValue({
      comment: [],
      token: "newToken",
    });

    render(<FeedPage />);

    expect(
      await screen.findByRole("textbox", { name: "Post a comment" }),
    ).toBeTruthy();
    expect(screen.getByRole("button", { name: "Post Comment" })).toBeTruthy();
  });

  test("It displays a new comment on the post", async () => {
    localStorage.setItem("token", "testToken");

    getPosts.mockResolvedValue({
      posts: [
        {
          _id: "12345",
          message: "Hello everyone!",
          likes: [],
          user: { username: "testUser", _id: "6b16b37ad20bc401a0a0b8dd" },
        },
      ],
      token: "newToken",
    });

    getComments.mockResolvedValueOnce({
      comment: [],
      token: "newToken",
    });

    createComment.mockResolvedValue({
      token: "updatedToken",
    });

    getComments.mockResolvedValueOnce({
      comment: [{ post_id: "123", message: "Good post", commenter: {id: "123", username: "Test commenter"} }],
      token: "finalToken",
    });

    render(<FeedPage />);
    const user = userEvent.setup();
    const messageInput = await screen.findByRole("textbox", {
      name: "Post a comment",
    });
    const postButton = await screen.getByRole("button", {
      name: "Post Comment",
    });

    await user.type(messageInput, "Good post");
    await user.click(postButton);

    expect(await screen.findByText("Good post")).toBeTruthy();
  });
});
