import createFetchMock from "vitest-fetch-mock";
import { describe, expect, vi } from "vitest";

import { getComments, createComment } from "../../src/services/comments";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

createFetchMock(vi).enableMocks();

describe("Comments Service", () => {
  describe("getComments", () => {
    test("Includes a token with its request", async () => {
      fetch.mockResponseOnce(
        JSON.stringify({ comment: [], token: "newToken" }),
        {
          status: 200,
        },
      );

      await getComments("testPostId", "testToken");

      const fetchArguments = fetch.mock.lastCall;
      const url = fetchArguments[0];
      const options = fetchArguments[1];

      expect(url).toEqual(`${BACKEND_URL}/posts/testPostId/comments`);
      expect(options.method).toEqual("GET");
      expect(options.headers["Authorization"]).toEqual("Bearer testToken");
    });

    test("rejects with an error if the status is not 200", async () => {
      fetch.mockResponseOnce(
        JSON.stringify({ message: "Something went wrong" }),
        { status: 400 },
      );

      let error;
      try {
        await getComments("testPostId", "testToken");
      } catch (err) {
        error = err;
      }

      expect(error).toBeDefined();
      expect(error.message).toEqual("Unable to fetch comments");
    });
  });

  describe("createComment", () => {
    test("Sends the post ID, message and token", async () => {
      fetch.mockResponseOnce(
        JSON.stringify({
          comment: { message: "Good post" },
          token: "newToken",
        }),
        { status: 201 },
      );

      await createComment("testPostId", "Good post", "testToken");

      const [url, options] = fetch.mock.lastCall;

      expect(url).toEqual(`${BACKEND_URL}/posts/testPostId/comments`);
      expect(options.method).toEqual("POST");
      expect(options.headers["Content-Type"]).toEqual("application/json");
      expect(options.headers.Authorization).toEqual("Bearer testToken");
      expect(JSON.parse(options.body)).toEqual({ message: "Good post" });
    });

    test("Returns the created comment and refreshed token", async () => {
      const response = {
        comment: { _id: "commentId", message: "Good post" },
        token: "newToken",
      };
      fetch.mockResponseOnce(JSON.stringify(response), { status: 201 });

      const result = await createComment(
        "testPostId",
        "Good post",
        "testToken",
      );

      expect(result).toEqual(response);
    });

    test("Rejects when the backend returns an error", async () => {
      fetch.mockResponseOnce(
        JSON.stringify({ message: "Something went wrong" }),
        { status: 400 },
      );

      await expect(
        createComment("testPostId", "Good post", "testToken"),
      ).rejects.toThrow("Unable to create comment");
    });
  });
});
