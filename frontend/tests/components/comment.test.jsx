import { render, screen } from "@testing-library/react";
import '@testing-library/jest-dom'
import { test, vi } from "vitest";

import Comment from "../../src/components/Comment";

describe("Comment", () => {
  test("Comment displays the message & commenter", () => {
    const testComment = {_id: "123", message: "Test comment", commenter: "Test commenter"};
    render(<Comment comment={testComment} />);

    const paragraph = screen.getAllByRole("paragraph");
    expect(paragraph[0]).toHaveTextContent("Test comment")
    expect(paragraph[1]).toHaveTextContent("Test commenter")
  });
});
