import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

import Post from "../../src/components/Post";

vi.mock("react-router", () => {
    const navigateMock = vi.fn();
    const useNavigateMock = () => navigateMock;
    return { useNavigate: useNavigateMock };
});

describe("Post", () => {
  test("displays the message as an article", () => {
    const testPost = { _id: "123", message: "test message" };
    render(<Post post={testPost} />);

    const article = screen.getByRole("article");
    expect(article.textContent).toBe("test message");
  });
});
