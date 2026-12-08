import createFetchMock from "vitest-fetch-mock";
import { describe, expect, vi } from "vitest";

import { getPosts, editPost } from "../../src/services/posts";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

// Mock fetch function
createFetchMock(vi).enableMocks();

describe("posts service", () => {
  describe("getPosts", () => {
    test("includes a token with its request", async () => {
      fetch.mockResponseOnce(JSON.stringify({ posts: [], token: "newToken" }), {
        status: 200,
      });

      await getPosts("testToken");

      // This is an array of the arguments that were last passed to fetch
      const fetchArguments = fetch.mock.lastCall;
      const url = fetchArguments[0];
      const options = fetchArguments[1];

      expect(url).toEqual(`${BACKEND_URL}/posts`);
      expect(options.method).toEqual("GET");
      expect(options.headers["Authorization"]).toEqual("Bearer testToken");
    });

    test("rejects with an error if the status is not 200", async () => {
      fetch.mockResponseOnce(
        JSON.stringify({ message: "Something went wrong" }),
        { status: 400 }
      );

      let error;
      try {
        await getPosts("testToken");
      } catch (err) {
        error = err;
      }

      // Check that an error was thrown, and that it has the right message
      expect(error).toBeDefined();
      expect(error.message).toEqual("Unable to fetch posts");
    });
  });
  describe("editPost", () => {
    test("sends a POST request with the correct details", async () => {
      fetch.mockResponseOnce(
        JSON.stringify({ message: "Post edited", token: "newToken" }),
        { status: 200 }
      );

      await editPost("123", "Updated message", "testToken");

      const fetchArguments = fetch.mock.lastCall;
      const url = fetchArguments[0];
      const options = fetchArguments[1];

      expect(url).toEqual(`${BACKEND_URL}/posts/123/edit`);
      expect(options.method).toEqual("POST");
      expect(options.headers["Content-Type"]).toEqual("application/json");
      expect(options.headers["Authorization"]).toEqual("Bearer testToken");
      expect(JSON.parse(options.body)).toEqual({ message: "Updated message" });
  });
  test("returns the response from the backend", async () => {
  const mockResponse = {
    message: "Post edited",
    token: "newToken"
  };

  fetch.mockResponseOnce(JSON.stringify(mockResponse), { status: 200 });

  const response = await editPost("123", "Updated message", "testToken");

  expect(response).toEqual(mockResponse);
});
test("throws an error if the response is unsuccessful", async () => {
  fetch.mockResponseOnce(
    JSON.stringify({ message: "Unable to edit post" }),
    { status: 403 }
  );

  await expect(
    editPost("123", "Updated message", "testToken")
  ).rejects.toThrow("Unable to edit post");
});
});
});
