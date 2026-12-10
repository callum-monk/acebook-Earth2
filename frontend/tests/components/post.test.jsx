import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import Post from "../../src/components/Post";
import userEvent from "@testing-library/user-event";
import { editPost } from "../../src/services/posts";

vi.mock("react-router", () => {
  const navigateMock = vi.fn();
  const useNavigateMock = () => navigateMock;
  return {
    useNavigate: useNavigateMock,
    Link: ({ to, children }) => <a href={to}>{children}</a>,
  };
});

vi.mock("../../src/services/posts", () => ({
  editPost: vi.fn(),
}));

describe("Post", () => {
  const testPost = {
    _id: "123",
    message: "test message",
    likes: [],
    createdAt: "2026-12-07T13:38:00.000Z",
    user: {
      username: "testUser",
      _id: "6b16b37ad20bc401a0a0b8dd",
    },
  };
  test("displays the message as an article and displays the username", () => {
    render(<Post post={testPost} userId="6b16b37ad20bc401a0a0b8dd" />);
    const article = screen.getByRole("article");
    expect(article).toHaveTextContent(
      "testUsertest message7 Dec 2026, 13:38Likes: 0👍 Like",
    );
    expect(screen.getByRole("link", { name: "testUser" })).toHaveAttribute(
      "href",
      "/users/6b16b37ad20bc401a0a0b8dd",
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
  test("edit button is visible to author", () => {
    render(<Post post={testPost} userId="6b16b37ad20bc401a0a0b8dd" />);
    expect(
      screen.getByRole("button", { name: "Edit Post" }),
    ).toBeInTheDocument();
  });
  test("edit button is not visible to non-author", () => {
    render(<Post post={testPost} userId="different-user-id" />);
    expect(
      screen.queryByRole("button", { name: "Edit Post" }),
    ).not.toBeInTheDocument();
  });
  test("When user clicks edit, textarea appears, prefilled with original message", async () => {
    const user = userEvent.setup();
    render(<Post post={testPost} userId="6b16b37ad20bc401a0a0b8dd" />);
    const editButton = screen.getByRole("button", { name: "Edit Post" });
    await user.click(editButton);
    const textarea = screen.getByLabelText("Edit Post");
    expect(textarea).toHaveValue("test message");
  });
  test("When a user edits a post, the text content is changed", async () => {
    const user = userEvent.setup();
    render(<Post post={testPost} userId="6b16b37ad20bc401a0a0b8dd" />);
    const editButton = screen.getByRole("button", { name: "Edit Post" });
    await user.click(editButton);
    const textarea = screen.getByLabelText("Edit Post");
    await user.clear(textarea);
    await user.type(textarea, "my new post");
    const saveChangesButton = screen.getByRole("button", {
      name: "Save changes",
    });
    await user.click(saveChangesButton);
    const article = screen.getByRole("article");
    expect(article).toHaveTextContent("my new post");
  });
  test("When a user submits an empty post, an error is received", async () => {
    const user = userEvent.setup();
    render(<Post post={testPost} userId="6b16b37ad20bc401a0a0b8dd" />);
    const editButton = screen.getByRole("button", { name: "Edit Post" });
    await user.click(editButton);
    const textarea = screen.getByLabelText("Edit Post");
    await user.clear(textarea);
    await user.type(textarea, " ");
    const saveChangesButton = screen.getByRole("button", {
      name: "Save changes",
    });
    await user.click(saveChangesButton);
    expect(
      await screen.findByText("Please enter a message!"),
    ).toBeInTheDocument();
  });
  test("When a user cancels editing, the original post reappears unchanged", async () => {
    const user = userEvent.setup();

    render(<Post post={testPost} userId="6b16b37ad20bc401a0a0b8dd" />);

    await user.click(screen.getByRole("button", { name: "Edit Post" }));

    const textarea = screen.getByLabelText("Edit Post");

    await user.clear(textarea);
    await user.type(textarea, "This is my changed message");

    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(screen.getByText("test message")).toBeInTheDocument();
    expect(screen.queryByLabelText("Edit post")).not.toBeInTheDocument();
  });
});
