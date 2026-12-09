import { beforeEach, describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import "@testing-library/jest-dom/vitest";

import { ProfilePage } from "../../src/pages/Profile/ProfilePage";
import { getProfile } from "../../src/services/profile";

vi.mock("../../src/services/profile", () => ({
  getProfile: vi.fn(),
}));

vi.mock("../../src/components/Post", () => ({
  default: ({ post, userId }) => (
    <article>
      {post.message}
      <span>Viewer: {userId}</span>
    </article>
  ),
}));

function renderProfile(userId = "author-id") {
  return render(
    <MemoryRouter initialEntries={[`/users/${userId}`]}>
      <Routes>
        <Route path="/users/:userId" element={<ProfilePage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("ProfilePage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    localStorage.setItem("token", "original-token");
  });

  test("loads the user from the URL and displays their posts", async () => {
    getProfile.mockResolvedValue({
      user: { _id: "author-id", username: "author" },
      posts: [{ _id: "post-1", message: "Hello from author" }],
      viewerUserId: "viewer-id",
      token: "new-token",
    });

    renderProfile();

    expect(await screen.findByRole("heading", { name: "author" }))
      .toBeInTheDocument();
    expect(screen.getByText("Hello from author")).toBeInTheDocument();
    expect(screen.getByText("Viewer: viewer-id")).toBeInTheDocument();
    expect(getProfile).toHaveBeenCalledWith(
      "author-id",
      "original-token",
    );
  });

  test("shows a message when the user has no posts", async () => {
    getProfile.mockResolvedValue({
      user: { _id: "author-id", username: "author" },
      posts: [],
      viewerUserId: "viewer-id",
      token: "new-token",
    });

    renderProfile();

    expect(await screen.findByText("No posts.")).toBeInTheDocument();
  });

  test("shows an API error instead of trying to display a profile", async () => {
    getProfile.mockRejectedValue(new Error("User not found"));

    renderProfile("missing-id");

    expect(await screen.findByText("User not found")).toBeInTheDocument();
  });
});