import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import Comment from "../../src/components/Comment";

describe("Comment", () => {
  test("Comment displays the message & commenter", () => {
    const testComment = {
      _id: "123",
      message: "Test comment",
      commenter: {
        id: "123",
        username: "Test commenter"
      },
    };
    render(<Comment comment={testComment} />);

    const paragraph = screen.getAllByRole("paragraph");
    expect(paragraph[0]).toHaveTextContent("Test comment");
    expect(paragraph[1]).toHaveTextContent("Test commenter");
  });
});
