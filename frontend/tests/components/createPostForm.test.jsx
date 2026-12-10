import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import { CreatePostForm } from "../../src/components/CreatePostForm";
import { getPosts, createPost, getPostImage } from "../../src/services/posts";
import { FeedPage } from "../../src/pages/Feed/FeedPage";

vi.mock("../../src/services/posts", () => {
    return {
        getPosts: vi.fn(),
        createPost: vi.fn(),
        getPostImage: vi.fn()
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

describe("Create Post Form", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    localStorage.clear();
  });

  test("It displays the create post form", () => {
    render(<CreatePostForm token="testToken" />);

        const messageInput = screen.getByLabelText("Make a Post");
        const imageInput = screen.getByLabelText("Upload Image")
        const postButton = screen.getByRole("button", { name: "Post" });

        expect(messageInput).toBeTruthy();
        expect(imageInput).toBeTruthy();
        expect(postButton).toBeTruthy();
    });

  test("It allows a user to type a message", async () => {
    render(<CreatePostForm token="testToken" />);

    const user = userEvent.setup();
    const messageInput = screen.getByLabelText("Make a Post");

    await user.type(messageInput, "Hello everyone!");

    expect(messageInput.value).toEqual("Hello everyone!");
  });

  test("It prevents a user from submitting an empty post", async () => {
    render(<CreatePostForm token="testToken" />);

    const user = userEvent.setup();
    const postButton = screen.getByRole("button", { name: "Post" });

    await user.click(postButton);

    expect(screen.getByText("Please enter a message!")).toBeTruthy();
    expect(createPost).not.toHaveBeenCalled();
  });

  test("It prevents a user from submitting a whitespace-only post", async () => {
    render(<CreatePostForm token="testToken" />);

    const user = userEvent.setup();
    const messageInput = screen.getByLabelText("Make a Post");
    const postButton = screen.getByRole("button", { name: "Post" });

    await user.type(messageInput, "   ");
    await user.click(postButton);

    expect(screen.getByText("Please enter a message!")).toBeTruthy();
    expect(createPost).not.toHaveBeenCalled();
  });    
  
  test("It allows a user to submit a valid text-only post", async () => {
    createPost.mockResolvedValue({ token: "newToken" });

    render(<CreatePostForm token="testToken" />);

    const user = userEvent.setup();
    const messageInput = screen.getByLabelText("Make a Post");
    const postButton = screen.getByRole("button", { name: "Post" });

    await user.type(messageInput, "Hello everyone!");
    await user.click(postButton);

        expect(createPost).toHaveBeenCalledWith(
            "Hello everyone!",
            null, // createPost expects three arguments, an image as the 2nd
            "testToken"
        );
    });

    test("It allows a user to submit a valid text and image post", async () => {
        createPost.mockResolvedValue({ token: "newToken" });

        render(<CreatePostForm token="testToken" />);

        const user = userEvent.setup();
        const messageInput = screen.getByLabelText("Make a Post");
        const postButton = screen.getByRole("button", { name: "Post" });
        const imageInput = screen.getByLabelText("Upload Image")

        const picFile = new File(['file'], 'file.png', { type: 'image/png }'})

        await user.type(messageInput, "Hello everyone!");
        await user.upload(imageInput, picFile);
        await user.click(postButton);

        expect(createPost).toHaveBeenCalledWith(
            "Hello everyone!",
            picFile,
            "testToken"
        );
    });

  test("It displays an error if creating a post fails", async () => {
    createPost.mockRejectedValue(new Error("Request failed"));

    render(<CreatePostForm token="testToken" />);

    const user = userEvent.setup();
    const messageInput = screen.getByLabelText("Make a Post");
    const postButton = screen.getByRole("button", { name: "Post" });

    await user.type(messageInput, "Hello everyone!");
    await user.click(postButton);

    expect(await screen.findByText("Unable to create post")).toBeTruthy();
  });

  test("It clears the message after a successful post", async () => {
    createPost.mockResolvedValue({ token: "newToken" });

    render(<CreatePostForm token="testToken" />);

    const user = userEvent.setup();
    const messageInput = screen.getByLabelText("Make a Post");
    const postButton = screen.getByRole("button", { name: "Post" });

    await user.type(messageInput, "Hello everyone!");
    await user.click(postButton);

    await waitFor(() => {
      expect(messageInput.value).toEqual("");
    });
  });

  test("It notifies the feedpage after a successful submission", async () => {
    createPost.mockResolvedValue({ token: "newToken" });

    const onPostCreated = vi.fn();

    render(<CreatePostForm token="testToken" onPostCreated={onPostCreated} />);

    const user = userEvent.setup();
    const messageInput = screen.getByLabelText("Make a Post");
    const postButton = screen.getByRole("button", { name: "Post" });

    await user.type(messageInput, "Hello everyone!");
    await user.click(postButton);

    await waitFor(() => {
      expect(onPostCreated).toHaveBeenCalledTimes(1);
    });
  });

  test("It displays the create post form on the feed", async () => {
    localStorage.setItem("token", "testToken");

    getPosts.mockResolvedValue({
      posts: [],
      token: "newToken",
    });

    render(<FeedPage />);

        expect(await screen.findByLabelText("Make a Post")).toBeTruthy();
        expect(await screen.findByLabelText("Upload Image")).toBeTruthy();
        expect(screen.getByRole("button", { name: "Post" })).toBeTruthy();
    });

    test("It displays a new post with an image on the feed", async () => {
        localStorage.setItem("token", "testToken");
        const picFile = new File(['fake image content'], 'file.png', { type: 'image/png' })


        getPosts.mockResolvedValueOnce({
            posts: [],
            token: "newToken"
        });

        createPost.mockResolvedValue({
            token: "updatedToken"
        });

        getPosts.mockResolvedValueOnce({
            posts: [{
                _id: "12345",
                message: "Hello everyone!",
                img: {
                    contentType: "image/png"
                },
                user: { _id: "u1", username: "testUser" },
                likes: [],
                createdAt: "2026-01-01T12:00:00.000Z",
                updatedAt: "2026-01-01T12:00:00.000Z",
            }],
            token: "finalToken",
            userId: "u1"
        });

        getPostImage.mockResolvedValue(
            new Blob(["fake image content"], { type: "image/png" })
        );

        render(<FeedPage />);

        const user = userEvent.setup();
        const messageInput = await screen.findByLabelText("Make a Post");
        const imageInput = await screen.findByLabelText("Upload Image");
        const postButton = screen.getByRole("button", { name: "Post" });

        await user.type(messageInput, "Hello everyone!");
        await user.upload(imageInput, picFile)
        await user.click(postButton);

        expect(createPost).toHaveBeenCalledWith(
            "Hello everyone!",
            picFile,
            "finalToken"
        );
        expect(await screen.findByText("Hello everyone!")).toBeTruthy();
        expect(await screen.findByRole("img", {name: "Post attachment"})).toBeTruthy();
    });

    render(<FeedPage />);

    const user = userEvent.setup();
    const messageInput = await screen.findByLabelText("Make a Post");
    const postButton = screen.getByRole("button", { name: "Post" });

    await user.type(messageInput, "Hello everyone!");
    await user.click(postButton);

    expect(await screen.findByText("Hello everyone!")).toBeTruthy();
  });
});
